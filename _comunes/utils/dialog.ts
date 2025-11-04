import { createApp, h } from 'vue';
import Modal from '@/components/Modal.vue';
import BaseButton from '@/components/base/BaseButton.vue';

export const confirmDialog = (title: string, message: string): Promise<boolean> => {
  return new Promise((resolve) => {
    const div = document.createElement('div');
    document.body.appendChild(div);

    const app = createApp({
      setup() {
        return () => h(Modal, {
          modelValue: true,
          title,
          'onUpdate:modelValue': (value: boolean) => {
            if (!value) {
              resolve(false);
              cleanup();
            }
          },
          onConfirm: () => {
            resolve(true);
            cleanup();
          },
          onCancel: () => {
            resolve(false);
            cleanup();
          },
          confirmText: 'Confirmar',
          cancelText: 'Cancelar'
        }, () => message);
      }
    });

    const cleanup = () => {
      app.unmount();
      document.body.removeChild(div);
    };

    // Register the BaseButton component globally for the modal
    app.component('BaseButton', BaseButton);

    app.mount(div);
  });
};