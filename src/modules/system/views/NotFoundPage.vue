<template>
  <section class="not-found text-center">
    <v-container class="py-12">
      <v-icon
        icon="mdi-emoticon-sad-outline"
        size="96"
        color="primary"
      />
      <h1 class="text-h4 font-weight-bold mt-6 mb-2">
        ページが見つかりません
      </h1>
      <p class="text-body-1 text-medium-emphasis mb-6">
        指定されたURLは移動されるか、既に削除された可能性があります。
      </p>
      <v-btn
        color="primary"
        prepend-icon="mdi-home"
        :to="{ name: 'dashboard' }"
      >
        ダッシュボードへ戻る
      </v-btn>
    </v-container>
  </section>
</template>

