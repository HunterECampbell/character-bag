<script lang="ts" setup>
import { ref } from 'vue';
import { useEmailStore } from '@/stores/email/email.store';

import MyButton from '@/components/my-components/MyButton.vue';
import MyCard from '@/components/my-components/MyCard.vue';
import MyInput from '@/components/my-components/MyInput.vue';
import MyTextarea from '@/components/my-components/MyTextarea.vue';

const emailStore = useEmailStore();

const email = ref('');
const isValidEmail = ref(true);
const message = ref('');

const sendEmail = async (): Promise<boolean> => {
  const res = await emailStore.contactUs({ email: email.value, message: message.value });
  return res;
};
const checkEmailValidity = (): void => {
  if (email.value.length === 0) return;

  const regex = new RegExp(/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/g);
  isValidEmail.value = regex.test(email.value);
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
