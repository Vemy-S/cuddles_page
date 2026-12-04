# Cuddles — sitio web

Página principal, documentos legales y soporte de la app Cuddles. HTML y CSS estáticos, bilingüe (ES/EN), sin cookies ni analítica.

| Ruta | Página | Dónde se usa |
|---|---|---|
| `/` | Página principal | Ficha de la tienda (Marketing URL) |
| `/privacy/` | Política de privacidad | `EXPO_PUBLIC_PRIVACY_URL`, App Store Connect, Google Play |
| `/terms/` | Términos de servicio (v1) | `EXPO_PUBLIC_TERMS_URL` |
| `/support/` | Soporte y FAQ | `EXPO_PUBLIC_SUPPORT_URL`, App Store Connect (Support URL) |
| `/guidelines/` | Normas de la comunidad | Enlazada desde los términos |
| `/child-safety/` | Estándares contra el abuso infantil (CSAE) | Google Play → Child safety standards (obligatoria) |
| `/delete-account/` | Cómo eliminar la cuenta | Google Play → Data safety → Delete account URL (obligatoria) |

El idioma se elige con `?lang=es` o `?lang=en`; si no se indica, se usa la última elección guardada o el idioma del navegador. La app puede enlazar con el idioma activo, por ejemplo `…/privacy/?lang=en`.

## Uso

Son archivos HTML normales: se editan directamente. Para verlos en local:

```sh
python3 -m http.server 8000   # desde esta carpeta → http://localhost:8000
```

Los textos en español y en inglés están en el mismo archivo. Los bloques `lang="es"` y `lang="en"` se muestran según el idioma elegido.

## Antes de publicar: buscar y reemplazar

En VS Code, usa *Buscar en archivos* (⇧⌘F) en esta carpeta:

- [x] Correo de contacto: `mimosesp@gmail.com`. Aparece en 7 archivos como enlace `mailto:`; si cambia, búscalo y reemplázalo.
- [ ] `[CONFIRMAR:` → reemplaza cada `<mark class="todo">[CONFIRMAR: …]</mark>` completo por el dato real:
  - razón social, domicilio;
  - país: está en español e inglés; revisa en cuál de los dos bloques está cada uno;
  - días de logs, días de backups;
  - horas de respuesta a reportes;
  - ley aplicable.
- [ ] Botones de App Store y Google Play en `index.html`: cuando existan, cambia el `<span class="btn btn-soft" aria-disabled="true">` por un `<a class="btn btn-primary" href="URL">`.

Cuando no quede ningún `[CONFIRMAR:`, está lista.

Si cambian los textos legales, actualiza la fecha de "Última actualización" / "Last updated". Si cambian los **términos** de forma importante, sube la versión (v1 → v2) en `terms/index.html` y también `CURRENT_TERMS_VERSION` en `apps/mobile/lib/api.ts`, para que la app vuelva a pedir la aceptación.

## Lo que la web promete y la app o el equipo deben cumplir

Los textos describen la app tal como está hoy. Si algo de esto cambia, actualiza la página correspondiente:

- **Eliminación de cuenta por correo** (`/delete-account/`): alguien tiene que atender esas solicitudes y verificar la identidad sin correo, preguntando por el nombre de los espacios.
- **Moderación**: la web dice que una persona revisa cada reporte y prioriza los de posibles menores. Hace falta una persona responsable, `SAFETY_ADMIN_TOKEN` configurado y el registro como reportante en NCMEC (CyberTipline) si se opera en EE. UU.
- **Fotos**: si se activan las cargas a R2, hay que actualizar la política (proveedor Cloudflare, retención) y borrar los objetos al eliminar una cuenta.
- **No hay límite de intentos de inicio de sesión** en la API. La política no lo promete; si lo añades, puedes mencionarlo.

## Despliegue en GitHub Pages

1. Crea un repo (por ejemplo `cuddles-web`) y sube el **contenido** de esta carpeta a la raíz.
2. En el repo: Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.
3. Opcional: en la misma pantalla, añade tu dominio en *Custom domain*.

No necesita Actions ni build. Cada push a `main` se publica solo en uno o dos minutos. Si el repo es privado, Pages requiere un plan de pago de GitHub; con un repo público es gratis.

La página 404 usa rutas desde la raíz del dominio, así que se ve bien con un dominio propio. En `usuario.github.io/cuddles-web/` puede salir sin estilos, pero el resto de páginas funcionan igual.

Después, configura las variables en EAS:

```sh
cd apps/mobile
eas env:create --environment production --name EXPO_PUBLIC_PRIVACY_URL --value https://TU-DOMINIO/privacy/ --visibility plaintext
eas env:create --environment production --name EXPO_PUBLIC_TERMS_URL   --value https://TU-DOMINIO/terms/   --visibility plaintext
eas env:create --environment production --name EXPO_PUBLIC_SUPPORT_URL --value https://TU-DOMINIO/support/ --visibility plaintext
```

## Formularios de privacidad de las tiendas

Respuestas coherentes con la política. Revísalas si cambia la app.

### App Store Connect → App Privacy

- **Tracking**: No.
- **Data Linked to You**, todo con el propósito *App Functionality*:
  - *Contact Info → Name*: el nombre visible puede ser un nombre real.
  - *Identifiers → User ID*: el nombre de usuario.
  - *User Content → Other User Content*: tareas, deseos, notas, premios y reportes.
  - *Other Data*: confirmación de edad y versión de términos aceptada.
- **No se recoge**: correo, teléfono, ubicación, contactos, fotos, salud, compras, historial de navegación, diagnósticos ni datos de uso con fines de analítica.
- *Sensitive Info*: el contenido puede revelar aspectos de la vida sexual. Apple no lo exige si no lo solicitas expresamente, pero considera declararlo; consúltalo con tu asesor.
- **Age Rating**: responde con honestidad al cuestionario (temática adulta o sugerente) y marca 18+ si aplica.

### Google Play → Data safety

- **Recopilados**, procesados en tránsito con cifrado y obligatorios salvo que se indique:
  - *Personal info → Name* (nombre visible) y *User IDs* (usuario).
  - *App activity → Other user-generated content* y *App interactions*.
  - *Device or other IDs*: token de notificaciones push. Es opcional.
- **Compartidos con terceros**: No. Los proveedores que actúan por cuenta tuya no cuentan como "compartir".
- **Cifrado en tránsito**: Sí.
- **Eliminación**: Sí; dentro de la app y en `/delete-account/`.
- **Child safety standards**: URL `/child-safety/` y el correo de `child_safety_contact`.
- **Target audience**: solo 18+. **Content rating**: responde el cuestionario de IARC.

> Los textos legales son un borrador hecho a partir del código. Antes de publicar, que los revise un abogado, sobre todo la verificación de edad por autodeclaración, el tratamiento de datos de la vida íntima (art. 9 del RGPD) y la ley aplicable.
