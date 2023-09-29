<script lang="ts" setup>
import { ref } from 'vue';
import { useHead } from '@unhead/vue';
import { useI18n } from 'vue-i18n';
import { useGeneralStore } from '@/stores/general/general.store';
import { useUserStore } from '@/stores/user/user.store';
import { logout } from '@/utils';
import { AlertTypeOptions } from '@/types';

import GeneralDeleteBagIcon from '@/assets/svg-components/general-delete-bag-icon.vue';
import MyButtonIconWithLabel from '@/components/my-components/MyButtonIconWithLabel.vue';
import MyCard from '@/components/my-components/MyCard.vue';
import MyDivider from '@/components/my-components/MyDivider.vue';
import MyModal from '@/components/my-components/MyModal.vue';

import ThemePicker from '@/components/general/ThemePicker.vue';

const generalStore = useGeneralStore();
const { t } = useI18n();
const userStore = useUserStore();

useHead({
  title: t('pages.settings'),
  meta: [
    {
      name: t('pages.meta_tags.settings.name'),
      content: t('pages.meta_tags.settings.content'),
    },
  ],
});

const showDeleteModal = ref(false);

const deleteAccount = async (): Promise<void> => {
  generalStore.setLoading({ value: true, message: t('character_sheet.delete.loading_message') });

  try {
    toggleDeleteModal();
    await userStore.deleteAccount();
    logout();
    generalStore.setLoading({ value: false });
  } catch (err) {
    toggleDeleteModal();
    generalStore.setLoading({ value: false });
    generalStore.showAlertModal({
      type: AlertTypeOptions.Error,
      message: t('character_sheet.delete.alert_message'),
    });
  }
};
const toggleDeleteModal = (): void => {
  showDeleteModal.value = !showDeleteModal.value;
};
</script>

<template>
  <my-card
    id="settings-view"
    class="pb-6 px-4 overflow flex align-center flex-column"
    width="80%"
    height="70%"
  >
    <h1 id="theme-title" class="header mt-6 mb-2">
      {{ $t('settings.theme.title') }}
    </h1>

    <div id="theme-picker-area" class="flex-center-row flex-wrap">
      <ThemePicker class="ma-2" />
    </div>

    <my-divider />

    <div id="delete-account-area">
      <my-button-icon-with-label
        id="delete-account-button"
        :label="$t('settings.delete_account.buttons.delete')"
        @click="toggleDeleteModal"
      >
        <GeneralDeleteBagIcon id="delete-account-icon" />
      </my-button-icon-with-label>
    </div>
  </my-card>

  <my-modal
    v-if="showDeleteModal"
    id="delete-account-modal"
    width="80%"
    :finish-button-label="$t('settings.delete_account.buttons.delete')"
    @click-outside="toggleDeleteModal"
    @cancel-click="toggleDeleteModal"
    @finish-click="deleteAccount"
  >
    <GeneralDeleteBagIcon id="delete-account-modal-icon" class="mx-auto mb-2" />
    <h1 id="delete-modal-header" class="modal-header ma-0">
      {{ $t('settings.delete_account.title') }}
    </h1>

    <div id="delete-modal-message-area" class="my-0 overflow">
      <p class="delete-modal-message">
        {{ $t('settings.delete_account.message_start_1') }}
        <b>{{ $t('settings.delete_account.message_start_2') }}</b>
        {{ $t('settings.delete_account.message_start_3') }}
      </p>

      <p class="delete-modal-message mb-2">{{ $t('settings.delete_account.message_middle') }}</p>
      <ul class="mt-0">
        <li class="delete-modal-message">
          {{ $t('settings.delete_account.message_list.value_1') }}
        </li>
        <li class="delete-modal-message">
          {{ $t('settings.delete_account.message_list.value_2') }}
        </li>
      </ul>
    </div>
  </my-modal>
</template>

<style lang="scss" scoped>
#settings-view {
  #theme-picker-area {
    // 135px is the ThemePicker width and 16px is the margin
    max-width: calc(135px * 6 + 8px * 12);
  }

  #delete-account-area {
    #delete-account-button {
      &:hover {
        background: $error;
      }

      border-color: $error;
      margin: 0 auto 8px auto;

      #delete-account-icon {
        height: 65px;
      }
    }
  }
}

#delete-account-modal {
  ::v-deep(.my-modal-card) {
    border-color: $error;
  }

  ::v-deep(.my-modal-finish-button) {
    &:hover {
      background: lighten($error, 3%);
    }

    border-color: transparent;
    background: $error;
  }

  #delete-account-modal-icon {
    width: 65px;
  }

  .delete-modal-message {
    font-size: 32px;
    text-align: left;
  }
}
</style>
