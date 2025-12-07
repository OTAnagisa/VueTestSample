<template>
  <section>
    <header class="d-flex flex-wrap align-center justify-space-between gap-4 mb-6">
      <div>
        <h1 class="text-h5 font-weight-bold mb-1">在庫管理</h1>
        <p class="text-body-2 text-medium-emphasis">
          需要予測と調達計画を最適化し、欠品と過剰在庫を防ぎます。
        </p>
      </div>
      <div class="d-flex gap-2">
        <v-btn
          color="primary"
          prepend-icon="mdi-warehouse"
        >
          倉庫を追加
        </v-btn>
        <v-btn
          variant="tonal"
          prepend-icon="mdi-file-table"
        >
          棚卸レポート
        </v-btn>
      </div>
    </header>

    <RouterView />
  </section>
</template>

