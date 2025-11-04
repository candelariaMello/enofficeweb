import { ref, onMounted } from 'vue';
import { parametrosService } from '@/services/parametros.service';
import { TipoParametro } from '@/types/parametros';

export function useParametros(tipo: TipoParametro) {
  const parametros = ref<{ value: number; label: string; parametroBaseId: number }[]>([]);
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  const loadParametros = async () => {
    try {
      isLoading.value = true;
      const data = await parametrosService.getByTipo(tipo);
      
      if (data && Array.isArray(data)) {
        parametros.value = data.map(param => ({
          value: param?.id ?? 0,
          label: param?.descripcion ?? 'Sin descripción',
          parametroBaseId: param?.parametroBaseId ?? 0,
        }));
      } else {
        parametros.value = [];        
      }
    } catch (err) {
      console.error('Error loading parametros:', err);
      error.value = 'Error al cargar los parámetros';
      parametros.value = []; // Reset to empty array on error
    } finally {
      isLoading.value = false;
    }
  };

  onMounted(() => {
    loadParametros();
  });

  return {
    parametros,
    isLoading,
    error,
    loadParametros
  };
}