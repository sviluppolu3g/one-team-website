<?php
// Codici d'accesso alle note di demo2026 (solo hash: i codici in chiaro li ha LU3G).
// Per cambiare un codice: php -r 'echo password_hash("NUOVO-CODICE", PASSWORD_DEFAULT);' e sostituisci l'hash.
if (!defined('NOTES_CONFIG') && basename($_SERVER['SCRIPT_FILENAME'] ?? '') === 'config.php') { http_response_code(404); exit; }
return [
    'codes' => [
        'team' => '$2y$10$TAjNTlNWk7keMVwFEYeQyupy8ETTzqFwgMz.p3ravpV01iZ07A7P6',      // LU3G: modifica ed elimina tutte le note, prompt per Claude
        'reviewer' => '$2y$10$IFSeHy.rfE0uzy8lkDLAL.RgHftGhDuysKEuuPwpEA8A66Uqjk7Ou',  // cliente: scrive note e risposte, modifica ed elimina solo le proprie
    ],
];
