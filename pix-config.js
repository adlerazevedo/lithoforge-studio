'use strict';
// Configure somente uma chave cuja publicação tenha sido autorizada pelo titular.
// Uma chave aleatória EVP é preferível a CPF ou telefone num repositório público.
// Opcional: link HTTPS oficial de cobrança/doação emitido pelo banco.
const LITHOFORGE_PIX=Object.freeze({key:'',recipient:'',paymentUrl:''});
