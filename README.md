# Plantilla general de motorepuestos

Catálogo estático adaptable a celulares con búsqueda, categorías y consultas por WhatsApp. Los productos, precios, logo e ilustraciones son de muestra.

## Versiones

- `main` contiene la plantilla general y la moto animada.
- `motogarage506` conserva la versión personalizada con su logo y productos.

## Personalizar

Abrí `index.html` para ver la plantilla. Editá `STORE` y `PRODUCTS` en `data.js`. Guardá las imágenes PNG en `assets` y actualizá las rutas de cada producto.

El logo se carga automáticamente desde `assets/logo.png`. La ilustración principal está en `assets/moto-ilustrada.png`.

Para habilitar WhatsApp, ingresá el número comercial con código de país y solo dígitos en `STORE.whatsapp` y cambiá `demo` a `false`. En modo demo se muestra una vista previa de la consulta.

## Publicación

El flujo de GitHub Pages publica la plantilla de `main` en la raíz y la versión de `motogarage506` en la ruta `/motogarage506/`. Los cambios en cualquiera de las dos ramas vuelven a publicar el sitio.

Para operar una tienda comercial, desplegá los archivos en tu servidor. La plantilla no procesa pagos ni sincroniza inventario.
