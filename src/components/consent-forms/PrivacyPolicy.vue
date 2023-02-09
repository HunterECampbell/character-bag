<script lang="ts" setup>
const emit = defineEmits(['accepted-policy']);
const props = defineProps<{
  showCheckbox: boolean;
}>();
</script>

<template>
  <div id="privacy-policy">
    <h1 id="title" class="mt-0 modal-header">{{ $t('login.privacy_policy.title') }}</h1>

    <p id="introduction" class="mb-0">{{ $t('login.privacy_policy.introduction_paragraph') }}</p>

    <section id="purpose">
      <h2 id="purpose-title">{{ $t('login.privacy_policy.purpose.title') }}</h2>
      <p id="purpose-p">{{ $t('login.privacy_policy.purpose.paragraph') }}</p>
      <ul id="purpose-ul">
        <li class="purpose-li">{{ $t('login.privacy_policy.purpose.list.value_1') }}</li>
        <li class="purpose-li">{{ $t('login.privacy_policy.purpose.list.value_2') }}</li>
        <li class="purpose-li">{{ $t('login.privacy_policy.purpose.list.value_3') }}</li>
        <li class="purpose-li">{{ $t('login.privacy_policy.purpose.list.value_4') }}</li>
      </ul>
    </section>

    <section id="data-collected">
      <h2 id="data-collected-title">{{ $t('login.privacy_policy.data_collected.title') }}</h2>
      <p id="data-collected-p">{{ $t('login.privacy_policy.data_collected.paragraph') }}</p>
      <ul id="data-collected-ul">
        <li class="data-collected-li">
          {{ $t('login.privacy_policy.data_collected.list.value_1') }}
        </li>
        <li class="data-collected-li">
          {{ $t('login.privacy_policy.data_collected.list.value_2') }}
        </li>
        <li class="data-collected-li">
          {{ $t('login.privacy_policy.data_collected.list.value_3') }}
        </li>
        <li class="data-collected-li">
          {{ $t('login.privacy_policy.data_collected.list.value_4') }}
        </li>
      </ul>
    </section>

    <section id="data-retention-and-security">
      <h2 id="data-retention-and-security-title">
        {{ $t('login.privacy_policy.data_retention_and_security.title') }}
      </h2>
      <p id="data-retention-and-security-p">
        {{ $t('login.privacy_policy.data_retention_and_security.paragraph') }}
      </p>
    </section>

    <section id="rights">
      <h2 id="rights-title">{{ $t('login.privacy_policy.rights.title') }}</h2>
      <p id="rights-p">{{ $t('login.privacy_policy.rights.paragraph') }}</p>
    </section>

    <section v-if="props.showCheckbox" id="consent">
      <h2 id="consent-title">{{ $t('login.privacy_policy.consent.title') }}</h2>
      <p class="consent-p">{{ $t('login.privacy_policy.consent.paragraph_1') }}</p>
      <!-- TODO: Checkbox -->
      <p class="consent-p">{{ $t('login.privacy_policy.consent.paragraph_2') }}</p>
    </section>

    <section id="contact">
      <h2 id="contact-title">
        {{
          props.showCheckbox
            ? $t('login.privacy_policy.contact.title')
            : $t('login.privacy_policy.contact.title_2')
        }}
      </h2>
      <p class="contact-p">{{ $t('login.privacy_policy.contact.paragraph_1') }}</p>
      <p class="contact-p">{{ $t('login.privacy_policy.contact.paragraph_2') }}</p>
    </section>
  </div>
</template>

<style lang="scss" scoped>
section,
p {
  text-align: left;
}

h2 {
  margin-bottom: 12px;
  margin-top: 32px;
}

p {
  margin-top: 0;
}

ul {
  margin-top: -8px;
}
</style>
