import { ref, onMounted } from 'vue';
import { productosService } from '@/services/productos.service';

export function useProductos() {
  const productos = ref<{ value: number; label: string; }[]>([]);
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  const loadProductos = async () => {
    try {
      isLoading.value = true;
      const data = await productosService.getAll();
      productos.value = data.map(p => ({
        value: p.id,
        label: p.descripcion
      }));
    } catch (err) {
      error.value = 'Error al cargar productos';
      console.error('Error loading productos:', err);
    } finally {
      isLoading.value = false;
    }
  };

  onMounted(() => {
    loadProductos();
  });

  return {
    productos,
    isLoading,
    error,
    loadProductos
  };
}