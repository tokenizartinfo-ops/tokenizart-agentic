---
type: Knowledge Concept
title: "Venta y Transferencia Micro-Steps"
resource: "urn:tokenizart:knowledge:03-Atelier/Micro-Steps/Venta-y-Transferencia-Micro-Steps"
tags:
  - "tokenizart"
status: stable
generated: { by: tokenizart-manual-export/2.0, at: 2026-12-21T00:00:00Z }
verified: { by: process:tokenizart-curation, at: 2026-12-21T00:00:00Z }
sources:
  - id: atelier-interactive
    resource: "https://tokenizart-biblioteca.tokenizart-info.workers.dev/atelier/manual/#ch-transfer"
    title: "Venta y Transferencia Micro-Steps"
    author: team:tokenizart
    last_modified: 2026-12-21
source-sha256: 0eb3b48d5cfd0affcd2a24132f61d9a50d6178b50c1ceb7e6f367874893ee440
---

# Transferir una obra

Verificá el Token ID, la red y el destinatario en el resumen. Una transferencia del token no acredita por sí sola pago, entrega física o cesión de derechos.

[Español](https://tokenizart-biblioteca.tokenizart-info.workers.dev/atelier/manual/#ch-transfer) · [English](https://tokenizart-biblioteca.tokenizart-info.workers.dev/en/atelier/manual/#ch-transfer) · [Português (Brasil)](https://tokenizart-biblioteca.tokenizart-info.workers.dev/pt-br/atelier/manual/#ch-transfer)

## Identificá la obra antes de enviarla

`transfer-check` · [Ver pantalla](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Manual-Atelier.html#es/transfer-check) · [Abrir en el PDF](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Atelier-ES.pdf#page=200)

1. Con la cuenta titular, abrí Obras → Propias y elegí Minteadas.
2. Buscá el título y abrí la ficha. Cotejá la imagen, el autor y el Token ID con la persona que va a recibirlo.
3. Para conservar una referencia, pulsá Dar vuelta la obra, abrí el sello Mint y guardá el enlace Token e historial en blockchain si aparece.
4. Pulsá Volver a la obra. Esperá a que termine la consulta de custodia y pulsá Transferir.
5. En Transferir Obra, volvé a comparar el Token ID con el de la ficha.

## Elegí una de las tres formas de indicar el destino

`transfer-recipient` · [Ver pantalla](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Manual-Atelier.html#es/transfer-recipient) · [Abrir en el PDF](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Atelier-ES.pdf#page=203)

1. En Destinatario, elegí una sola opción. Si cambiás de opción, el formulario borra la selección anterior.
2. Para elegir un contacto guardado, pulsá Mis contactos. Abrí Buscar Usuario y seleccioná su nombre.
3. Si falta, pulsá Agregar usuario. Escribí su correo de Atelier y tocá Agregar Contacto. Si no aparece, confirmá el correo antes de seguir.
4. Si acordaron usar una wallet externa, pulsá Ingresar wallet y pegá la dirección pública completa en Wallet de Destino.
5. Cotejá toda la dirección que aparece debajo con la que te confirmó el destinatario. Cerrá el selector si sigue abierto.

## Autorizá y comprobá la transferencia

`transfer-sign` · [Ver pantalla](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Manual-Atelier.html#es/transfer-sign) · [Abrir en el PDF](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Atelier-ES.pdf#page=111)

1. En Autorizar esta operación, elegí Passkey del dispositivo si está disponible. También podés elegir Contraseña de transacciones e ingresar la clave de la wallet.
2. Pulsá Confirmar Transacción y leé el aviso. Si ingresaste una dirección manualmente, verás una advertencia de envío fuera de Tokenizart.
3. Elegí Cancelar para revisar los datos. Si todo coincide, pulsá Aceptar y completá la verificación del dispositivo si elegiste Passkey.
4. Mantené la pestaña abierta hasta recibir el resultado. Si sigue pendiente, esperá sin volver a firmar.
5. Tras el aviso de éxito, consultá el enlace del token que guardaste. Guardá el hash de la transacción. Verificá con el destinatario que el Token ID y la dirección de destino coincidan.
