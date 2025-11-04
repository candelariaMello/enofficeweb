<template>  
  <div aria-live="assertive" class="fixed inset-0 flex items-end px-4 py-6 pointer-events-none sm:p-6 sm:items-start z-[100]">
    <div class="w-full flex flex-col items-center space-y-4">
      <ToastNotification
        v-for="notification in notifications"
        :key="notification.id"
        :show="notification.show"
        :type="notification.type"
        :message="notification.message"
        :title="notification.title"
        :duration="notification.duration"
        :auto-close="notification.autoClose"
        @close="closeNotification(notification.id)"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent } from 'vue';
import ToastNotification from './ToastNotification.vue';
import { notificationService } from '@/services/notification.service';

export default defineComponent({
  name: 'NotificationContainer',
  components: {
    ToastNotification
  },
  setup() {
    const notifications = computed(() => notificationService.getNotifications());

    const closeNotification = (id: number) => {
      notificationService.removeNotification(id);
    };

    return {
      notifications,
      closeNotification
    };
  }
});
</script>