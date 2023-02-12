<script lang="ts" setup>
import MyCheckbox from '../my-components/MyCheckbox.vue';

const emit = defineEmits(['accepted-terms']);
const props = defineProps<{
  showCheckbox?: boolean;
}>();

const emitAcceptTerms = (value: boolean): void => {
  emit('accepted-terms', value);
};
</script>

<template>
  <div id="terms-and-conditions">
    <h1 id="title" class="mt-0 modal-header">{{ $t('terms_and_conditions.title') }}</h1>

    <section id="introduction">
      <h2 id="introduction-title">{{ $t('terms_and_conditions.introduction.title') }}</h2>
      <p id="introduction-p">{{ $t('terms_and_conditions.introduction.paragraph') }}</p>
    </section>

    <section id="website-use">
      <h2 id="website-use-title">{{ $t('terms_and_conditions.website_use.title') }}</h2>
      <p id="website-use-p">{{ $t('terms_and_conditions.website_use.paragraph') }}</p>
    </section>

    <section id="intellectual-property">
      <h2 id="intellectual-property-title">
        {{ $t('terms_and_conditions.intellectual_property.title') }}
      </h2>
      <p id="intellectual-property-p">
        {{ $t('terms_and_conditions.intellectual_property.paragraph') }}
      </p>
    </section>

    <section id="warranties-disclaimer">
      <h2 id="warranties-disclaimer-title">
        {{ $t('terms_and_conditions.warranties_disclaimer.title') }}
      </h2>
      <p id="warranties-disclaimer-p">
        {{ $t('terms_and_conditions.warranties_disclaimer.paragraph') }}
      </p>
    </section>

    <section id="liability-limitation">
      <h2 id="liability-limitation-title">
        {{ $t('terms_and_conditions.liability_limitation.title') }}
      </h2>
      <p id="liability-limitation-p">
        {{ $t('terms_and_conditions.liability_limitation.paragraph') }}
      </p>
    </section>

    <section id="jurisdiction">
      <h2 id="jurisdiction-title">{{ $t('terms_and_conditions.jurisdiction.title') }}</h2>
      <p id="jurisdiction-p">{{ $t('terms_and_conditions.jurisdiction.paragraph') }}</p>
    </section>

    <section id="term-changes">
      <h2 id="term-changes-title">{{ $t('terms_and_conditions.term_changes.title') }}</h2>
      <p id="term-changes-p">{{ $t('terms_and_conditions.term_changes.paragraph') }}</p>
    </section>

    <section id="termination">
      <h2 id="termination-title">{{ $t('terms_and_conditions.termination.title') }}</h2>
      <p id="termination-p">{{ $t('terms_and_conditions.termination.paragraph') }}</p>
    </section>

    <section id="agreement">
      <h2 id="agreement-title">{{ $t('terms_and_conditions.agreement.title') }}</h2>
      <p id="agreement-p">
        {{
          props.showCheckbox
            ? $t('terms_and_conditions.agreement.paragraph_1')
            : $t('terms_and_conditions.agreement.paragraph_2')
        }}
      </p>
    </section>

    <section v-if="props.showCheckbox" id="agree-checkbox-area" class="mt-4">
      <my-checkbox :title="$t('terms_and_conditions.checkbox')" @change="emitAcceptTerms" />
    </section>
  </div>
</template>

<style lang="scss" scoped>
section {
  text-align: left;
}

h2 {
  margin-bottom: 12px;
  margin-top: 32px;
}

p {
  margin-top: 0;
}
</style>
