<?php

class JWT {
    private static $secret = 'cleanpro_secret_key_2024_premium_service';
    private static $algorithm = 'HS256';
    
    public static function encode($data, $expiresIn = 86400) {
        $header = json_encode(['alg' => self::$algorithm, 'typ' => 'JWT']);
        $payload = json_encode(array_merge($data, [
            'iat' => time(),
            'exp' => time() + $expiresIn
        ]));
        
        $header = rtrim(strtr(base64_encode($header), '+/', '-_'), '=');
        $payload = rtrim(strtr(base64_encode($payload), '+/', '-_'), '=');
        
        $signature = hash_hmac('sha256', "$header.$payload", self::$secret, true);
        $signature = rtrim(strtr(base64_encode($signature), '+/', '-_'), '=');
        
        return "$header.$payload.$signature";
    }
    
    public static function decode($token) {
        $parts = explode('.', $token);
        if (count($parts) !== 3) {
            return null;
        }
        
        list($header, $payload, $signature) = $parts;
        
        $expectedSignature = hash_hmac('sha256', "$header.$payload", self::$secret, true);
        $expectedSignature = rtrim(strtr(base64_encode($expectedSignature), '+/', '-_'), '=');
        
        if (!hash_equals($signature, $expectedSignature)) {
            return null;
        }
        
        $decoded = json_decode(base64_decode(strtr($payload, '-_', '+/')), true);
        
        if ($decoded['exp'] < time()) {
            return null;
        }
        
        return $decoded;
    }
    
    public static function verify($token) {
        return self::decode($token) !== null;
    }
}
?>
