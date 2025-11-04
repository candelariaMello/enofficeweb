import { ref, onMounted } from 'vue';
import { sucursalesService } from '@/services/sucursales.service';

export function useSucursales() {
  const sucursales = ref<{ value: number; label: string; empresaId: number; }[]>([]);
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  const loadSucursales = async () => {
    try {
      isLoading.value = true;
      const data = await sucursalesService.getAll();
      sucursales.value = data.map(sucursal => ({
        value: sucursal.id,
        label: sucursal.nombre,
        empresaId: sucursal.empresaId
      }));
    } catch (err) {
      error.value = 'Error al cargar sucursales';
      console.error('Error loading sucursales:', err);
    } finally {
      isLoading.value = false;
    }
  };

  onMounted(() => {
    loadSucursales();
  });

  return {
    sucursales,
    isLoading,
    error,
    loadSucursales
  };
}