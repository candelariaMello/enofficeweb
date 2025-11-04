import { ref, onMounted } from 'vue';
import { empresasService } from '@/services/empresas.service';

export function useEmpresas() {
  const empresas = ref<{ value: number; label: string; }[]>([]);
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  const loadEmpresas = async () => {
    try {
      isLoading.value = true;
      const data = await empresasService.getAll();
      empresas.value = data.map(empresa => ({
        value: empresa.id,
        label: empresa.nombre
      }));
    } catch (err) {
      error.value = 'Error al cargar empresas';
      console.error('Error loading empresas:', err);
    } finally {
      isLoading.value = false;
    }
  };

  onMounted(() => {
    loadEmpresas();
  });

  return {
    empresas,
    isLoading,
    error,
    loadEmpresas
  };
}