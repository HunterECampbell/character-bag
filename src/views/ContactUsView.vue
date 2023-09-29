<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { useHead } from '@unhead/vue';
import { useI18n } from 'vue-i18n';
import { useEmailStore } from '@/stores/email/email.store';
import { useGeneralStore } from '@/stores/general/general.store';
import { useUserStore } from '@/stores/user/user.store';
import { AlertTypeOptions } from '@/types';

import MyButton from '@/components/my-components/MyButton.vue';
import MyCard from '@/components/my-components/MyCard.vue';
import MyInput from '@/components/my-components/MyInput.vue';
import MyTextarea from '@/components/my-components/MyTextarea.vue';

const emailStore = useEmailStore();
const generalStore = useGeneralStore();
const userStore = useUserStore();
const { t } = useI18n();

useHead({
  title: t('pages.contact_us'),
  meta: [
    {
      name: t('pages.meta_tags.contact_us.name'),
      content: t('pages.meta_tags.contact_us.content'),
    },
  ],
});

onMounted(() => {
  if (userStore.userData.email) email.value = userStore.userData.email;
});

const email = ref('');
const isValidEmail = ref(true);
const message = ref('');

const checkEmailValidity = (): void => {
  if (email.value.length === 0) return;

  const regex = new RegExp(/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/g);
  isValidEmail.value = regex.test(email.value);
};
const sendEmail = async (): Promise<void> => {
  generalStore.setLoading({ value: true, message: t('contact_us.loading') });

  try {
    const res = await emailStore.contactUs({ email: email.value, message: message.value });

    if (res) {
      generalStore.showAlertModal({
        type: AlertTypeOptions.Success,
        message: t('contact_us.alerts.email_success'),
      });
      message.value = '';
    } else
      generalStore.showAlertModal({
        type: AlertTypeOptions.Error,
        message: t('contact_us.alerts.email_failure'),
      });

    generalStore.setLoading({ value: false });
  } catch (err) {
    console.error('Could not send email.', err);
    generalStore.showAlertModal({
      type: AlertTypeOptions.Error,
      message: t('contact_us.alerts.email_failure'),
    });
    generalStore.setLoading({ value: false });
  }
};
</script>

<template>
  <my-card
    id="contact-us-view"
    class="px-6 py-2 overflow flex flex-column"
    height="80%"
    width="60%"
  >
    <h1 id="contact-us-header" class="modal-header">{{ $t('contact_us.title') }}</h1>

    <my-input
      id="email-input"
      v-model="email"
      type="text"
      :name="$t('contact_us.inputs.email')"
      large
      @blur="checkEmailValidity"
    />
    <p v-if="!isValidEmail" id="email-error" class="mb-0 mt-1">
      {{ $t('contact_us.invalid_email') }}
    </p>

    <my-textarea
      id="message-textarea"
      v-model="message"
      class="mt-4"
      :name="$t('contact_us.inputs.message')"
    />

    <div id="footer-area" class="my-4 flex justify-end align-end">
      <my-button
        id="send-button"
        height="48px"
        :disabled="!email || !isValidEmail || !message"
        @click="sendEmail"
      >
        {{ $t('contact_us.buttons.send') }}
      </my-button>
    </div>
  </my-card>
</template>

<style lang="scss" scoped>
#contact-us-view {
  #email-error {
    color: red;
    text-align: left;
  }

  #footer-area {
    width: 100%;
    flex-grow: 1;
  }
}
</style>
