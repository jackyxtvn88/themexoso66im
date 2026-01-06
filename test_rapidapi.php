<?php
$apiKey = '940a818efamsh90f01ac3328b97ep17fe14jsn0ff423973488';
$url = 'https://kqxs.p.rapidapi.com/?id=mien-bac&date=2025-01-02';

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'x-rapidapi-host: kqxs.p.rapidapi.com',
    'x-rapidapi-key: ' . $apiKey
]);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$error = curl_error($ch);
curl_close($ch);

echo "HTTP Status: $httpCode\n";
echo "Error: " . ($error ?: 'None') . "\n";
echo "Response:\n";
echo $response . "\n";
