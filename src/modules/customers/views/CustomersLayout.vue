<template>
  <section>
    <header class="d-flex flex-wrap align-center justify-space-between gap-4 mb-6">
      <div>
        <h1 class="text-h5 font-weight-bold mb-1">顧客管理</h1>
        <p class="text-body-2 text-medium-emphasis">
          顧客情報の更新や対応履歴の確認を行い、顧客満足度を維持しましょう。
        </p>
      </div>
      <div class="d-flex gap-2">
        <v-btn
          color="primary"
          prepend-icon="mdi-account-plus"
        >
          顧客を追加
        </v-btn>
        <v-btn
          variant="tonal"
          prepend-icon="mdi-file-upload"
        >
          CSVインポート
        </v-btn>
      </div>
    </header>

    <RouterView />
  </section>
</template>

