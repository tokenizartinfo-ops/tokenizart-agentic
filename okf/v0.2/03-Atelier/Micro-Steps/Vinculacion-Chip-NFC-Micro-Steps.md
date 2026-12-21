---
type: Knowledge Concept
title: "Vinculacion Chip NFC Micro-Steps"
resource: "urn:tokenizart:knowledge:03-Atelier/Micro-Steps/Vinculacion-Chip-NFC-Micro-Steps"
tags:
  - "tokenizart"
status: stable
generated: { by: tokenizart-manual-export/2.0, at: 2026-12-21T00:00:00Z }
verified: { by: process:tokenizart-curation, at: 2026-12-21T00:00:00Z }
sources:
  - id: atelier-interactive
    resource: "https://tokenizart-biblioteca.tokenizart-info.workers.dev/atelier/manual/#ch-nfc"
    title: "Vinculacion Chip NFC Micro-Steps"
    author: team:tokenizart
    last_modified: 2026-12-21
source-sha256: 809eca9d974d439df6344dbedde5f35be0e5ac4fa03b32d7a0ab40e0abd3d7c0
---

# Del chip a la historia de la obra

La app lee el chip. Si ya está vinculado, muestra la pieza. Si es compatible y está disponible, cotejá la solicitud y la obra antes de vincular. Si no es reconocido, detenete. El certificador completa la vinculación desde la web. Una lectura por sí sola no autentica el objeto.

[Español](https://tokenizart-biblioteca.tokenizart-info.workers.dev/atelier/manual/#ch-nfc) · [English](https://tokenizart-biblioteca.tokenizart-info.workers.dev/en/atelier/manual/#ch-nfc) · [Português (Brasil)](https://tokenizart-biblioteca.tokenizart-info.workers.dev/pt-br/atelier/manual/#ch-nfc)

## Leer el chip e interpretar la respuesta

`nfc-read` · [Ver pantalla](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Manual-Atelier.html#es/nfc-read) · [Abrir en el PDF](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Atelier-ES.pdf#page=153)

1. Usá un iPhone compatible con lectura NFC, con conexión a internet y la app Tokenizart de la App Store. Podés consultar la Galería sin iniciar sesión.
2. En Galería, tocá el botón negro con ondas de la esquina inferior derecha. Acercá la parte superior trasera del iPhone al chip sin presionar la obra.
3. Si se abre una ficha, el chip ya está vinculado. Compará la imagen, el título y el autor con la pieza que tenés delante.
4. Si la app indica que el chip está disponible, podés preparar la vinculación. Leer el chip no lo vincula.
5. Si aparece «No se encontró el TAG», repetí la lectura con un solo chip. Si no lo reconoce, consultá a soporte. Usá el chip de Tokenizart.
6. Si la app indica que el chip no es válido, detenete y consultá a soporte. Ese aviso por sí solo no prueba una falsificación.
7. Si no hay respuesta, revisá la conexión y la compatibilidad del teléfono. Volvé a tocar el botón de lectura y acercá el iPhone a un solo chip.

## Solicitar la vinculación desde Atelier

`nfc-request` · [Ver pantalla](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Manual-Atelier.html#es/nfc-request) · [Abrir en el PDF](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Atelier-ES.pdf#page=154)

1. Como titular, entrá en Obras → Propias → Minteadas. Abrí la obra y verificá el título, la foto y el Token ID. En el ejemplo, Estación sur tiene el número 802.
2. Tocá Certificar. En «Seleccione Certificador», elegí a quien tendrá la obra y el chip a mano. Si vas a hacerlo vos, elegí tu nombre.
3. Si falta esa persona, tocá +, ingresá el correo de su cuenta y elegí Agregar Contacto. Seleccionala en la lista.
4. En Tipo de Certificación, elegí Vinculación NFC y tocá Enviar Solicitud.
5. Comprobá la obra y el certificador en el resumen. Tocá Confirmar Solicitud y después Aceptar.
6. Buscá el pedido en Certificaciones → Solicitadas → Pendientes. Si hay un error y aún no empezó la vinculación, tocá la X de la fila, Eliminar y Aceptar.

## Preparar la etiqueta VOID y vincular el chip

`nfc-write` · [Ver pantalla](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Manual-Atelier.html#es/nfc-write) · [Abrir en el PDF](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Atelier-ES.pdf#page=155)

1. Como certificador, reuní la obra, el chip disponible, la etiqueta VOID con holograma y las instrucciones del ToolBox. Si el soporte es metálico o va a la intemperie, consultá qué modelo usar.
2. En el menú de Tokenizart, tocá Iniciar Sesión. Ingresá el correo y la contraseña de la cuenta que recibió el pedido. Reservá la contraseña de la wallet para la firma en Atelier.
3. Abrí Certificaciones Pendientes y tocá la obra. Revisá el pedido en Certificación y la pieza en Obra. Si no coinciden, detenete antes de fijar el chip.
4. Seguí las instrucciones del kit para colocar el chip y el sello VOID en el dorso de la obra. Si la superficie es frágil o tenés dudas, consultá antes de adherirlos.
5. Tocá Vincular NFC. Acercá la parte superior del iPhone al chip y mantenela quieta hasta que la app responda.
6. Cuando aparezca «Tag Vinculado», volvé a Atelier para completar la certificación. Si se interrumpe la vinculación, revisá el estado en la web antes de volver a acercar el teléfono.

## Comprobar que la obra figura en Taggeadas

`nfc-tagged` · [Ver pantalla](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Manual-Atelier.html#es/nfc-tagged) · [Abrir en el PDF](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Atelier-ES.pdf#page=156)

1. Volvé a la web de Atelier con la cuenta del certificador. Abrí Certificaciones → Recibidas y elegí Taggeadas.
2. Buscá la obra por título. Compará el propietario y el tipo de certificación con la solicitud original.
3. Tocá el escudo de esa fila en Acciones. En Nueva Certificación, comprobá la obra, el tipo Vinculación NFC y el valor de Tag.
4. Si la obra sigue en Pendientes con el escudo deshabilitado, actualizá la lista. Si la app indicó éxito y el estado no cambia, consultá a soporte sin repetir la vinculación.

## Firmar en Atelier y verificar el comprobante

`nfc-issue` · [Ver pantalla](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Manual-Atelier.html#es/nfc-issue) · [Abrir en el PDF](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Atelier-ES.pdf#page=158)

1. En Nueva Certificación, revisá el campo Tag. Si la obra o el chip no corresponden, cerrá la ventana sin firmar.
2. En Resumen de la operación, comprobá que tengas un voucher de Vinculación NFC. Lo consume la cuenta del certificador.
3. En Autorizar esta operación, elegí Passkey del dispositivo si está habilitada. Si elegís Contraseña de transacciones, ingresá la de tu wallet.
4. Tocá Certificar, leé la confirmación y elegí Aceptar. Si usás Passkey, aprobá una sola vez cuando te lo pida el dispositivo.
5. Esperá el aviso de éxito y tocá Ver comprobante. Como certificador, buscá el registro en Recibidas → Certificadas. Como titular, consultá Solicitadas → Realizadas.
6. Abrí la ficha de la obra, tocá Dar vuelta la obra y desplegá el sello NFC en Historia de la obra. Volvé a leer el chip desde Galería y compará las fichas.
