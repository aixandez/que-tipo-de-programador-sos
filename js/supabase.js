const SUPABASE_URL = "https://raugctzbokxmrjubcfti.supabase.co";
const SUPABASE_KEY = "sb_publishable_afQUeWzWkXp5X0mIHbOEgA_fSuXQ6EZ";

async function guardarResultado(nombre, perfil) {
  try {
    const respuesta = await fetch(`${SUPABASE_URL}/rest/v1/resultados`, {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ nombre, perfil })
    });
    if (!respuesta.ok) console.error("No se guardó:", await respuesta.text());
  } catch (error) {
    console.error("No se guardó:", error);
  }
}