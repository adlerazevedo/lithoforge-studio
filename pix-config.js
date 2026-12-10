'use strict';
// Configure somente uma chave cuja publicação tenha sido autorizada pelo titular.
// Uma chave aleatória EVP é preferível a CPF ou telefone num repositório público.
// Opcional: link HTTPS oficial de cobrança/doação emitido pelo banco.
const LITHOFORGE_PIX=Object.freeze({key:'6eccc99e-066f-4ae8-84b8-07c84a124af0',recipient:'Adler Lima Botelho de Azevedo',paymentUrl:''});

// Only verified owner-controlled provider URLs. Empty means unavailable.
const LITHOFORGE_INTERNATIONAL=Object.freeze({paypal:'',stripe:'',github:'',kofi:''});
