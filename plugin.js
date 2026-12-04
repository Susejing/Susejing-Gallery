// Susejing Gallery v0.9.0
// RESTORE IN PROGRESS - temporary minimal shell while full file uploads
export async function screen() {
  return {
    type: "SingleChildScrollView",
    children: [{
      type: "Column",
      padding: 16,
      gap: 12,
      children: [
        { type: "Text", text: "Susejing Gallery 0.9.0", style: "title" },
        { type: "Text", text: "Actualizando el archivo completo... cierra y vuelve a abrir en un momento.", style: "body", color: "muted" }
      ]
    }]
  };
}
export async function screenEvent() { return null; }
