# Guía de Uso del Proyecto

Version de node: `18.20.5 `

## 1. Configuración Inicial

Para empezar a trabajar con el proyecto, sigue estos pasos:

1. **Clona el repositorio:**

   ```bash
   git clone <URL_DEL_REPOSITORIO>

   ```

2. **Instala las dependencias:**

   ```bash
   npm install

   ```

3. **Ejecuta el proyecto en modo desarrollo:**

   ```bash
   npm run dev
   ```

El servidor se ejecutará en http://localhost:3000.

## 2. Linting y Formateo de código

1. **Linting:**
   Para ejecutar el linter y verificar el código, usa el siguiente comando:

   ```bash
   npm run lint

   ```

2. **Formateo con Prettier:**
   Para formatear el código automáticamente con Prettier, ejecuta:

   ```bash
   npm run format

   ```

## 3. Convencional Commit

Este proyecto utiliza **Commitlint** para asegurarse de que los mensajes de commit sigan una convención consistente. Los tipos permitidos para los commits son:

- **feat**: Nuevas características.
- **fix** : Corrección de errores.
- **test**: Cambios relacionados con pruebas.
- **chore**: Tareas de mantenimiento.
- **refactor**: Refactorización de código.

Cada tipo de commit puede llevar un _scope_ entre paréntesis, indicando el área del proyecto que se ve afectada. Ejemplo:

           git commit -m "feat(project): Add new component"

## 4. Flujo de Trabajo con Husky

El proyecto está configurado para usar **Husky** con dos hooks principales: `pre-commit` y `commit-msg`.

### Pre-commit Hook

Este hook se ejecuta antes de realizar un commit y realiza las siguientes tareas:

- **Linting**: Si el código no pasa el linter, el commit se detendrá y se te pedirá corregir los errores.
- **Formateo con Prettier**: Si Prettier detecta algún problema de formato, lo corregirá automáticamente (aunque no siempre puede solucionar todos los problemas).

Si no se resuelven todos los problemas, el commit no se realizará hasta que el código pase las verificaciones.

### Commit-msg Hook

Después de que el `pre-commit` se haya ejecutado correctamente, se verifica el mensaje del commit con **Commitlint**. El mensaje debe seguir la convención de tipo y scope (por ejemplo, `feat(project): Add new component`). Si el mensaje no sigue esta convención, el commit será rechazado y se te pedirá que lo reescribas correctamente.

## 5. Notas adicionales

Para empezar a trabajar con el proyecto, sigue estos pasos:

- El proyecto está lanzado en Next.js, por lo que puedes aprovechar todas sus características para el desarrollo.

- Puerto predeterminado: 3000. Si deseas cambiar el puerto, consulta la documentación de Next.js.

- [Next.js Documentation](https://nextjs.org/docs)
