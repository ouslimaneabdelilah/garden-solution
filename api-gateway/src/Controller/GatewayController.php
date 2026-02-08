<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Contracts\HttpClient\HttpClientInterface;
use Symfony\Component\Routing\Attribute\Route;

final class GatewayController extends AbstractController
{
    private $client;

    private const SERVICE_MAP = [
        'favorites' => 'http://laravel-fav:8001',
        'products' => 'http://laravel-fav:8001',
        'categories' => 'http://laravel-fav:8001',
        'admin' => 'http://laravel-fav:8001',
    ];

    public function __construct(HttpClientInterface $client)
    {
        $this->client = $client;
    }

    #[Route('/api/{serviceName}/{path}', name: 'gateway_proxy', requirements: ['path' => '.*'], defaults: ['path' => null], priority: -1)]
    public function proxy(string $serviceName, ?string $path, Request $request): JsonResponse
    {
        if (!isset(self::SERVICE_MAP[$serviceName])) {
            return new JsonResponse(['error' => 'Service not found!'], 404);
        }

        $user = $this->getUser();

        // Security Checks
        if (($serviceName === 'admin' || (($serviceName === 'products' || $serviceName === 'categories') && $request->getMethod() !== 'GET'))) {
            if (!$this->isGranted('ROLE_ADMIN')) {
                return new JsonResponse(['error' => 'Access Denied: Admins only.'], 403);
            }
        }

        $baseUrl = self::SERVICE_MAP[$serviceName];

        $targetPath = $serviceName;
        if (!empty($path)) {
            $targetPath .= '/' . $path;
        }

        $targetUrl = $baseUrl . "/api/" . $targetPath;

        $headers = [
            'Content-Type' => 'application/json',
            'Accept' => 'application/json',
        ];

        if ($user) {
            $headers['X-User-Id'] = $user->getId();
        }

        try {
            $response = $this->client->request($request->getMethod(), $targetUrl, [
                'timeout' => 20,
                'headers' => $headers,
                'body' => $request->getContent(),
                'query' => $request->query->all(),
            ]);

            return new JsonResponse(
                $response->getContent(false),
                $response->getStatusCode(),
                [],
                true
            );
        } catch (\Throwable $e) {
            return new JsonResponse([
                'error' => "Gateway Error or Service Unreachable",
                'service' => $serviceName,
                'message' => $e->getMessage()
            ], 502);
        }
    }
}
