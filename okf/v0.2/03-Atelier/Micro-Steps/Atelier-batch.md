---
type: Knowledge Concept
title: "Certify por lote"
resource: "urn:tokenizart:knowledge:03-Atelier/Micro-Steps/Atelier-batch"
tags:
  - "tokenizart"
status: stable
generated: { by: tokenizart-manual-export/2.0, at: 2026-12-21T00:00:00Z }
verified: { by: process:tokenizart-curation, at: 2026-12-21T00:00:00Z }
sources:
  - id: atelier-interactive
    resource: "https://tokenizart-biblioteca.tokenizart-info.workers.dev/atelier/manual/#ch-batch"
    title: "Certify por lote"
    author: team:tokenizart
    last_modified: 2026-12-21
source-sha256: 55f7f7e6e7e6e7784cdc4cd8f6030ae5713f4a54df5b1218919fbf0142d7121e
---

# Certify por lote

El recorrido habilitado corresponde a una exhibición compartida. Revisá obras, emisor y los mismos adjuntos para todo el lote. El emisor consume un voucher de Certify por obra. Una solicitud a uno mismo identifica a ese emisor. Un COA corresponde a una sola obra.

[Español](https://tokenizart-biblioteca.tokenizart-info.workers.dev/atelier/manual/#ch-batch) · [English](https://tokenizart-biblioteca.tokenizart-info.workers.dev/en/atelier/manual/#ch-batch) · [Português (Brasil)](https://tokenizart-biblioteca.tokenizart-info.workers.dev/pt-br/atelier/manual/#ch-batch)

## Armar un pedido de exhibición

`batch-request` · [Ver pantalla](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Manual-Atelier.html#es/batch-request) · [Abrir en el PDF](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Atelier-ES.pdf#page=126)

1. Abrí Certificaciones → Certify por lote → Solicitar por lote. En Tipo de Certify elegí Exhibición.
2. Escribí el nombre exacto de la muestra. Si ya tiene código, desplegá «¿Tenés un código de muestra?» e ingresalo. Dejá el campo vacío para crear uno nuevo.
3. En «Quién va a certificar», elegí un contacto o «Certificar yo». El emisor elegido adjuntará los documentos y firmará.
4. Elegí una fecha y hora locales futuras para el vencimiento del permiso. Dejá tiempo para que el emisor revise el pedido.
5. Marcá entre 2 y 200 obras propias con Mint de esa muestra. Usá Cargar más obras si hace falta. Cotejá los títulos y los Token ID.
6. Tocá Revisar pedido. Verificá emisor, vigencia, obras y vouchers necesarios al emitir. Usá Editar selección para corregirlos.

## Autorizar, retirar o seguir el pedido

`batch-sent` · [Ver pantalla](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Manual-Atelier.html#es/batch-sent) · [Abrir en el PDF](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Atelier-ES.pdf#page=130)

1. Leé la autorización. El emisor puede reunir pedidos de la misma muestra y todos los titulares podrán consultar los archivos completos. Marcá la casilla si estás de acuerdo.
2. Tocá Enviar un pedido si elegiste un contacto, o Crear mi pedido si vas a emitir. En esta etapa no se consumen vouchers.
3. Esperá el mensaje Pedido enviado. Guardá la referencia del pedido y el código de la muestra. Para sumar a otro titular, acordá el mismo nombre, código y emisor.
4. Para anularlo desde esa pantalla, tocá Retirar pedido y Confirmar retiro. Esperá Pedido retirado. Si querés conservarlo, elegí Cancelar.
5. Si lo mantenés, entrá en Certify por lote → Solicitados y tocá Actualizar. Compará título, cantidad de obras, vigencia y estado.
6. Si vas a emitir, seguí en Lotes recibidos. Si el envío o el retiro quedó sin confirmar, consultá el estado y hablá con el emisor antes de repetirlo.

## Pedirte un Certify de exhibición

`batch-self` · [Ver pantalla](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Manual-Atelier.html#es/batch-self) · [Abrir en el PDF](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Atelier-ES.pdf#page=132)

1. En Solicitar por lote elegí Exhibición. Escribí la muestra y elegí Certificar yo. Definí la vigencia y marcá las obras.
2. Revisá y confirmá el pedido. En Solicitados verificá que aparezca una sola vez.
3. Sin cambiar de cuenta, entrá en Lotes recibidos. Localizá el mismo evento, verificá la selección y agregá el documento común.
4. Seguí la revisión y la firma como emisor. Verificá un voucher de Certify por cada obra.

## Reunir pedidos de la misma muestra

`batch-review` · [Ver pantalla](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Manual-Atelier.html#es/batch-review) · [Abrir en el PDF](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Atelier-ES.pdf#page=136)

1. Con la cuenta elegida para emitir, abrí Certificaciones → Certify por lote → Lotes recibidos. Tocá Ver solicitudes.
2. Buscá la muestra y revisá el vencimiento y la cantidad de obras de cada pedido. Desplegá Solicitud para cotejar la referencia y el código.
3. Marcá uno o más pedidos vigentes con el mismo nombre y código. Podés combinar varios titulares hasta un total de 200 obras.
4. Tocá Verificar selección. Compará cada Token ID con el catálogo o inventario de la exposición. Si algo difiere, elegí Cambiar selección.
5. Comprobá el saldo de la cuenta emisora. Para cinco obras necesitás cinco vouchers de Certify. Si faltan, revisá el saldo antes de seguir.

## Revisar los documentos antes de publicarlos

`batch-files` · [Ver pantalla](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Manual-Atelier.html#es/batch-files) · [Abrir en el PDF](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Atelier-ES.pdf#page=139)

1. En Descripción común, explicá qué acreditás para todas las obras. Incluí la muestra, la sede y las fechas en hasta 255 caracteres.
2. En Documentos del lote, tocá Preparar PDF o elegí un archivo en Archivos comunes. Usá un PDF creado en el Estudio para este lote o un PNG estático RGB o RGBA sin metadatos.
3. Usá Agregar otro documento para adjuntar hasta tres archivos en total. Cada copia final debe ocupar como máximo 256 KiB. Quitá los duplicados.
4. Abrí Ver PDF del lote o Ver imagen para cada adjunto. Revisá la copia final, sobre todo si se redujo de tamaño. Usá Quitar para reemplazarla.
5. Tocá «Ya están todos. Revisar». Marcá la primera casilla solo si el texto y los archivos corresponden a todas las obras.
6. Leé la segunda autorización. Si aceptás publicar los archivos y un registro por obra antes de la firma, marcala y tocá Revisar y comprobar el gas.
7. Cuando veas Antes de reservar, comprobá la cantidad y el saldo. Si todo coincide, tocá Reservar una sola vez y esperá la comprobación del gas.

## Reservar los vouchers y firmar una vez

`batch-sign` · [Ver pantalla](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Manual-Atelier.html#es/batch-sign) · [Abrir en el PDF](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Atelier-ES.pdf#page=144)

1. Con la reserva hecha, esperá mientras Atelier comprueba la cobertura. Si aparece Consultar estado, usalo antes de considerar cualquier reintento.
2. Esperá «Listo para firmar». Comprobá que Atelier cubra el gas y que quede tiempo en el contador.
3. Si aparece Elegí cómo firmar, seleccioná Passkey del dispositivo. Tocá Firmar con Passkey y confirmá una vez en tu dispositivo.
4. Si en cambio elegiste Clave de tu wallet y está habilitada, ingresala en el formulario y tocá Firmar el lote mientras el reloj esté activo.
5. Mantené abierta la ventana durante la verificación. Si el dispositivo cancela o la firma se cierra, usá Consultar estado antes de otro intento.

## Encontrar el comprobante y verificar cada obra

`batch-proof` · [Ver pantalla](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Manual-Atelier.html#es/batch-proof) · [Abrir en el PDF](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Atelier-ES.pdf#page=146)

1. Después de firmar, esperá la verificación de Gnosis. Puede tardar varios minutos. Si termina la consulta automática, tocá Consultar comprobante.
2. Si cerraste la pantalla o se cortó la conexión, volvé a Lotes recibidos y tocá Consultar envíos recientes.
3. Identificá el lote por la cantidad de obras y los Token ID. Consultá el comprobante de ese envío sin volver a firmar.
4. Cuando veas Lote confirmado, comprobá la cantidad de certificaciones y tocá Abrir comprobante en Gnosis. Hay una transacción para todo el lote.
5. En la ficha de cada pieza, tocá Dar vuelta la obra y abrí el sello de exposición. Revisá el emisor y los documentos compartidos.

## Si falta la confirmación de un lote

`batch-status` · [Ver pantalla](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Manual-Atelier.html#es/batch-status) · [Abrir en el PDF](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Atelier-ES.pdf#page=149)

1. Si está verificando la operación, esperá. Consultar comprobante busca el resultado del envío anterior.
2. Si venció el tiempo de firma o se interrumpió la Passkey, leé el aviso completo. Usá Consultar estado si aparece.
3. Con una reserva registrada, no prepares otro pedido ni reserves de nuevo. Volvé a Lotes recibidos y buscá los envíos recientes.
4. Solo retomá la firma si Atelier descartó un envío previo y vuelve a indicarte que está listo. Si persiste la duda, pedí ayuda con la hora y los Token ID.
