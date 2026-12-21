---
type: Knowledge Concept
title: "Escrow y custodia temporal"
resource: "urn:tokenizart:knowledge:03-Atelier/Micro-Steps/Atelier-escrow"
tags:
  - "tokenizart"
status: stable
generated: { by: tokenizart-manual-export/2.0, at: 2026-12-21T00:00:00Z }
verified: { by: process:tokenizart-curation, at: 2026-12-21T00:00:00Z }
sources:
  - id: atelier-interactive
    resource: "https://tokenizart-biblioteca.tokenizart-info.workers.dev/atelier/manual/#ch-escrow"
    title: "Escrow y custodia temporal"
    author: team:tokenizart
    last_modified: 2026-12-21
source-sha256: 5cae4d393190dd6635f2936affe0b513b07e4113e99fcbeca2087c99113a50e6
---

# Escrow y custodia temporal

Definan las condiciones, las partes, el agente que eligen y el documento del acuerdo. Consultá los pasos habilitados para tu rol. Tokenizart aporta la infraestructura. No actúa como agente ni garantiza el cumplimiento.

[Español](https://tokenizart-biblioteca.tokenizart-info.workers.dev/atelier/manual/#ch-escrow) · [English](https://tokenizart-biblioteca.tokenizart-info.workers.dev/en/atelier/manual/#ch-escrow) · [Português (Brasil)](https://tokenizart-biblioteca.tokenizart-info.workers.dev/pt-br/atelier/manual/#ch-escrow)

## Probá el recorrido con una obra de ejemplo

`escrow-demo` · [Ver pantalla](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Manual-Atelier.html#es/escrow-demo) · [Abrir en el PDF](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Atelier-ES.pdf#page=207)

1. Abrí Mis escrows. Bajá hasta Cómo funciona Escrow y pulsá Abrir demo interactiva.
2. En la demo, elegí iniciar como agente o depositante. En Explorá como, alterná entre los tres roles.
3. Pasá de Propuesta iniciada a Acuerdo registrado y Token en custodia. Observá dónde está el token en cada etapa.
4. Como agente, probá Simular entrega y Simular devolución. Compará la wallet de destino en cada caso.
5. Desplegá Acuerdo privado y Certify o Venta y costos durante el piloto. Para salir, pulsá Cerrar demo.

## Prepará una propuesta como depositante

`escrow-draft` · [Ver pantalla](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Manual-Atelier.html#es/escrow-draft) · [Abrir en el PDF](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Atelier-ES.pdf#page=208)

1. Abrí Mis escrows → Crear nuevo Escrow → Crear Escrow como depositante. También podés empezar en Obras → Propias → Minteadas.
2. Abrí la ficha, comprobá el Token ID y pulsá Escrow. Revisá el título, el número y la red Gnosis.
3. Abrí Beneficiario. Buscá por nombre o correo y elegí a quien podría recibir el token.
4. En Agente de escrow, elegí a la persona acordada por las partes. Debe ser distinta del beneficiario.
5. Si aparece Gestor (opcional) y las partes lo eligieron, leé las condiciones. Gestor deberá aceptar este expediente.

## Adjuntá el acuerdo y compartí la propuesta

`escrow-document` · [Ver pantalla](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Manual-Atelier.html#es/escrow-document) · [Abrir en el PDF](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Atelier-ES.pdf#page=209)

1. En el borrador, desplegá Finalidad y acuerdo privado (opcional). Podés omitir la finalidad o elegir una operación entre partes, una guarda en garantía o una venta si aparece.
2. Escribí las condiciones en hasta 1500 caracteres. Si acordaron adjuntar un documento, seleccioná un PDF de hasta 1 MiB.
3. Si te equivocaste de archivo, pulsá Quitar. Si el PDF fue rechazado, elegí otro y verificá el nombre antes de avanzar.
4. Leé qué podrá hacer el agente, marcá la casilla y pulsá Revisar borrador.
5. Cotejá los participantes y el documento. Usá Editar borrador para corregirlos o Cerrar borrador para salir sin enviar.
6. Si estás de acuerdo, marcá la autorización para compartir y pulsá Aceptar y enviar propuesta. Abrí Mis escrows para comprobar la recepción.

## Iniciá como agente y respondé como titular

`escrow-invitation` · [Ver pantalla](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Manual-Atelier.html#es/escrow-invitation) · [Abrir en el PDF](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Atelier-ES.pdf#page=210)

1. Como agente, abrí Mis escrows → Crear nuevo Escrow → Iniciar Escrow como agente si la opción está disponible.
2. Elegí dos contactos diferentes en Titular y depositante y Beneficiario. Ingresá el nombre de la obra y su Token ID en números, sin el signo #.
3. Marcá que aceptás actuar como agente y pulsá Enviar invitación. Mientras siga pendiente podés usar Retirar invitación.
4. Como titular, abrí Mis escrows → Invitaciones pendientes. Verificá la obra, el Token ID y las tres personas.
5. Si hay un error, pulsá Rechazar invitación. Si todo coincide, marcá la casilla y pulsá Aceptar e iniciar el Escrow.
6. Pulsá Ir al acuerdo cuando aparezca el enlace. Verificá el estado antes de repetir cualquier paso.

## Aceptá o cerrá una propuesta

`escrow-review` · [Ver pantalla](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Manual-Atelier.html#es/escrow-review) · [Abrir en el PDF](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Atelier-ES.pdf#page=212)

1. En Mis escrows, elegí Todos o Por iniciar. Identificá la tarjeta por el Token ID y leé Mi rol.
2. Desplegá Acuerdo y participantes para ver quién aceptó y quién sigue pendiente.
3. Abrí Detalle del acuerdo privado. Revisá el texto y, si hay un adjunto, pulsá Descargar documento privado.
4. Si falta tu aceptación como agente o depositante, pulsá Aceptar propuesta. Ambas aceptaciones permiten avanzar al registro.
5. Como beneficiario podés abrir Opciones del expediente → Aceptar como beneficiario (opcional). El registro puede avanzar sin esta aceptación.
6. Para cerrar la propuesta para los tres, abrí Opciones del expediente y elegí Retirar, Rechazar o Cerrar propuesta de escrow según tu rol.
7. Para la decisión elegida, leé y marcá la casilla. Pulsá Confirmar o Volver. Usá Actualizar bandeja para verificar el resultado.

## Confirmá tu rol en Gnosis

`escrow-register` · [Ver pantalla](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Manual-Atelier.html#es/escrow-register) · [Abrir en el PDF](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Atelier-ES.pdf#page=213)

1. Abrí Mis escrows → En curso y ubicá la obra. Si figura Por verificar, esperá a que se actualice el estado.
2. Tras la aceptación, esperá el registro en Gnosis. En Ver estado y comprobantes, consultá el número de acuerdo cuando aparezca.
3. Como agente, verificá las condiciones y pulsá Aceptar como agente cuando aparezca tu tarea. Esta firma habilita el paso del depositante.
4. Como beneficiario, si querés registrar tu participación y aparece la opción, pulsá Confirmar como beneficiario (opcional).
5. Para la acción de tu rol, pulsá Firmar con Passkey y completá la verificación del dispositivo si está disponible.
6. Si preferís usar la clave de tu wallet, ingresala y pulsá Firmar con clave de wallet o Firmar y enviar, según aparezca.
7. Esperá el resultado. Para el agente, comprobá que diga Agente confirmado en blockchain.

## Autorizá el Token ID y firmá el depósito

`escrow-deposit` · [Ver pantalla](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Manual-Atelier.html#es/escrow-deposit) · [Abrir en el PDF](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Atelier-ES.pdf#page=215)

1. Como depositante, abrí Mis escrows → En curso. Revisá el Token ID, el acuerdo y la confirmación del agente.
2. Si aparece Autorizar este ID, pulsalo. Revisá el permiso para que la bóveda pueda recibir ese token.
3. Si la bóveda pide permiso, firmalo con tu Passkey o clave de wallet. Esperá la confirmación. El token sigue en tu wallet.
4. Cuando se habilite Depositar en custodia, pulsalo. Si querés revisar el acuerdo antes de firmar, elegí Volver.
5. Firmá el depósito por separado. Esperá a que la tarjeta indique Token en custodia y buscala en En custodia.
6. Desplegá Ver estado y comprobantes y pulsá Ver depósito para verificar el movimiento en Gnosis.

## Evaluá un Certify durante el acuerdo

`escrow-certify` · [Ver pantalla](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Manual-Atelier.html#es/escrow-certify) · [Abrir en el PDF](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Atelier-ES.pdf#page=217)

1. En Mis escrows, buscá el acuerdo y desplegá Certificación voluntaria. Consultá Tu permiso de evaluación.
2. Para dar tu conformidad, elegí Autorizar evaluación de Certify. Para revocarla, elegí Retirar permiso de Certify cuando esté disponible.
3. Marcá la casilla y pulsá Confirmar. Volvé a abrir la sección para verificar el permiso.
4. Para solicitar el certificado, el titular abre Obras → Propias, elige la obra y pulsa Certificar. Durante la custodia, si está bloqueado, esperen a que concluya.
5. El titular elige certificador y tipo, pulsa Enviar Solicitud, revisa los datos y elige Confirmar Solicitud → Aceptar.
6. El certificador abre Certificaciones → Recibidas, revisa la solicitud y la visibilidad, adjunta la documentación pertinente y firma si corresponde.

## Entregá o devolvé el token según tu rol

`escrow-release` · [Ver pantalla](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Manual-Atelier.html#es/escrow-release) · [Abrir en el PDF](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Atelier-ES.pdf#page=219)

1. Abrí Mis escrows → En custodia. Verificá el Token ID y revisá con las partes las condiciones del acuerdo antes de decidir.
2. Como agente, pulsá Elegir destino de la obra. Elegí entregar al beneficiario o devolver al depositante según lo acordado.
3. Como depositante, podés pulsar Entregar a seguido del nombre del beneficiario. Para recuperar el token, la devolución la firma el agente o el beneficiario.
4. Como beneficiario, podés pulsar Devolver a seguido del nombre del depositante. Para recibir el token, la entrega la firma el agente o el depositante.
5. Leé el destino y el Token ID. Si algo no coincide, pulsá Volver. Si todo coincide, marcá la casilla de confirmación.
6. Usá Firmar con Passkey o ingresá la clave de la wallet. Según las opciones, pulsá Firmar con clave de wallet, Firmar entrega o Firmar devolución.
7. Esperá la confirmación en Gnosis. En Finalizados, comprobá el estado Escrow resuelto, el Token ID y el nombre de quien lo recibió.

## Consultá los comprobantes y el historial

`escrow-receipts` · [Ver pantalla](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Manual-Atelier.html#es/escrow-receipts) · [Abrir en el PDF](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Atelier-ES.pdf#page=221)

1. En Mis escrows, elegí Finalizados. Si no ves el acuerdo, seleccioná Todos y pulsá Actualizar bandeja.
2. Buscá la tarjeta y abrí Ver estado y comprobantes. Cotejá el número del acuerdo en Gnosis con los movimientos disponibles.
3. Abrí Ver depósito y, según el resultado, Ver entrega o Ver devolución. Para consultar el recibo de una operación, usá Ver recibo en Gnosis cuando aparezca.
4. Si tenés acceso a la ficha, abrila y pulsá Dar vuelta la obra. Desplegá Historial de custodia cuando esté disponible y leé las fechas en UTC.
5. Si el token volvió a tu wallet, revisá Obras → Propias → Minteadas. Usá Siguiente página si aparece para recorrer el resto de la lista.

## Si una firma queda pendiente o falla

`escrow-pending` · [Ver pantalla](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Manual-Atelier.html#es/escrow-pending) · [Abrir en el PDF](https://tokenizart-biblioteca.tokenizart-info.workers.dev/aula-media/Atelier-NFC-21/Entrega/Atelier-ES.pdf#page=223)

1. Si venció tu sesión, volvé a ingresar con la misma cuenta y abrí el acuerdo desde Mis escrows.
2. Si el estado está Por verificar, comprobá la conexión y esperá. Si aparece Identificador de la operación, desplegalo y pulsá Actualizar estado.
3. Si el envío o la reserva siguen sin verificar, conservá el expediente. Esperá el comprobante antes de firmar otra vez.
4. Cuando esté disponible, abrí Ver estado y comprobantes → Actualizar estado y revisá el resultado más reciente.
5. Si Atelier indica que faltó cobertura de gas y que no envió la operación, volvé a elegir la acción para que compruebe la cobertura.
6. Ante un fallo confirmado, elegí Verificar el fallo para preparar otro intento o Preparar un nuevo intento, según aparezca.
7. Esperá que se habilite la acción. Volvé a revisar el acuerdo antes de decidir si firmás de nuevo.
