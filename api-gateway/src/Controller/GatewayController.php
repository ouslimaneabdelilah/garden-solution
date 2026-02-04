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
        
    ];

    public function __construct(HttpClientInterface $client)
    {
        $this->client = $client;
    }

    #[Route('/api/{serviceName}/{path}', name: 'gateway_proxy', requirements: ['path' => '.+'])]
    public function proxy(string $serviceName, string $path, Request $request): JsonResponse
    {
        if (!isset(self::SERVICE_MAP[$serviceName])) {
            return new JsonResponse(['error' => 'Service not found!'], 404);
        }

        $user = $this->getUser();
        if ($serviceName === 'products' && $request->getMethod() !== 'GET') {
            if (!$this->isGranted('ROLE_ADMIN')) {
                return new JsonResponse(['error' => 'Only Admins can modify products!'], 403);
            }
        }
        $baseUrl = self::SERVICE_MAP[$serviceName];
        $targetUrl = $baseUrl . "/api/" . $path;

        try {
            $response = $this->client->request($request->getMethod(), $targetUrl, [
                'headers' => [
                    'X-User-Id' => $user ? $user->getUserIdentifier() : 'guest',
                    'Content-Type' => 'application/json',
                ],
                'body' => $request->getContent(),
                'query' => $request->query->all(),
            ]);

            return new JsonResponse($response->toArray(false), $response->getStatusCode());
            
        } catch (\Exception $e) {
            return new JsonResponse(['error' => "Service $serviceName is unreachable!"], 502);
        }
    }
}