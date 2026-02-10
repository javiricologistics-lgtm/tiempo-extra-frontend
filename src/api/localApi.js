export const localApi = {
  conductores: {
    list: async () => {
      const data = JSON.parse(localStorage.getItem("conductores") || "[]");
      return data;
    },

    add: async (conductor) => {
      const data = JSON.parse(localStorage.getItem("conductores") || "[]");
      data.push({
        id: crypto.randomUUID(),
        ...conductor,
      });
      localStorage.setItem("conductores", JSON.stringify(data));
    },
  },

  registros: {
    list: async (email) => {
      const data = JSON.parse(localStorage.getItem("registros") || "[]");
      return data.filter((r) => r.conductor === email);
    },

    listAll: async () => {
      return JSON.parse(localStorage.getItem("registros") || "[]");
    },

    add: async (registro) => {
      const data = JSON.parse(localStorage.getItem("registros") || "[]");

      data.push({
        id: crypto.randomUUID(),
        minutos_usados: 0,
        estado: "disponible",
        ...registro,
      });

      localStorage.setItem("registros", JSON.stringify(data));
    },

    update: async (id, cambios) => {
      const data = JSON.parse(localStorage.getItem("registros") || "[]");
      const index = data.findIndex((r) => r.id === id);
      if (index !== -1) {
        data[index] = { ...data[index], ...cambios };
        localStorage.setItem("registros", JSON.stringify(data));
      }
    },
  },

  solicitudes: {
    list: async () => {
      return JSON.parse(localStorage.getItem("solicitudes") || "[]");
    },

    add: async (solicitud) => {
      const data = JSON.parse(localStorage.getItem("solicitudes") || "[]");

      data.push({
        id: crypto.randomUUID(),
        estado: "pendiente",
        ...solicitud,
      });

      localStorage.setItem("solicitudes", JSON.stringify(data));
    },

    update: async (id, cambios) => {
      const data = JSON.parse(localStorage.getItem("solicitudes") || "[]");
      const index = data.findIndex((s) => s.id === id);
      if (index !== -1) {
        data[index] = { ...data[index], ...cambios };
        localStorage.setItem("solicitudes", JSON.stringify(data));
      }
    },
  },
};