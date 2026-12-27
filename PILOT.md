# One failing command, one tested fix

**€95 fixed fee for an agreed small bug** · Node.js or Python · English or Spanish

[Request a scope check on LinkedIn](https://www.linkedin.com/in/jaime-cabrera-rodriguez/) or [open a public request on GitHub](https://github.com/jaimecab/jaimecab/issues/new?template=pilot.md).

A good fit is a command that used to work and now produces the wrong output, a parser that mishandles one input or a background job that goes to the wrong queue. One repository, one reproducible issue, one expected outcome.

## What you receive

1. A regression test that fails on the original revision.
2. A small patch and the same test passing, with exact commands to run it yourself.
3. A short explanation of what broke, what changed and which cases were checked.

**Example from a merged contribution.** The [mcp-proxy maintainer](https://github.com/sparfenyuk/mcp-proxy/pull/361#pullrequestreview-6430872448) reproduced six failures independently. A one-line change brought the subprocess suite to 16 passes. For a Node.js example, see [SendAm's worker queue fix](https://github.com/EF-CHAIN/SendAm/pull/1468).

## Try the fix yourself

[Run a seven-case example in Docker](./record-check/README.md). An export loses its last row when the final newline is missing. Compare the same tests before and after the patch using only synthetic data.

## How to start

Send a public repo and version, a minimal command with invented data, the result today and the result you expect. A short example is enough.

> Node 22, version 1.4. Running `report --input sample.csv` with three rows returns a count of 2. I expect 3, including the last row when the file ends without a newline.

I check scope for free. Before any paid work, we agree in writing on the test that defines success, delivery date, price and payment terms. A request creates no obligation. Larger work, deployments, security reviews and upstream acceptance are outside this pilot. I use AI-assisted development and automated tests. Please mention any repository rules.

Use public code and synthetic inputs only. Never send credentials, production access, private logs, real financial records or customer data. This is an independent service. The projects linked above are examples of contributions.

## En español

[Ejemplo verificable](./record-check/README.md) · Un informe pierde la última fila. Antes del parche fallan tres pruebas. Después pasan las siete.

Por **95 €** corrijo un fallo pequeño y reproducible en Node.js o Python si encaja en el alcance. Recibes una prueba que falla antes y pasa después, el parche y los comandos para verificarlo. [Escríbeme por LinkedIn](https://www.linkedin.com/in/jaime-cabrera-rodriguez/) con un ejemplo inventado y el resultado esperado. Revisar el alcance es gratis. Acordamos por escrito la entrega y el pago antes de empezar. Uso herramientas de IA. Evita cualquier dato privado.
