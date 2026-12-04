<script setup lang="ts">

const accessibilityStore = useAccessibilityStore();

const grayscale = computed({
    get: () => accessibilityStore.grayscale,
    set: () => accessibilityStore.toggleGrayscale(),
});

interface Props {
    imageBefore: string;
    altBefore: string;
    imageAfter: string;
    altAfter: string;
    labelText?: string;
    orientation?: "horizontal" | "vertical";
    caption?: string;
    showQuickControls?: boolean;
};

const props = withDefaults(defineProps<Props>(), {
    orientation: "horizontal",
    labelText: "Glissez pour comparer l'ancien et le nouveau site",
    caption: "Comparaison visuelle avant et après refonte",
    showQuickControls: true,
});

const sliderPosition = ref(50); // 50%
const sliderId = useId();

const isVertical = computed(() => props.orientation === "vertical");
const visualPosition = computed(() => {
    return isVertical.value ? 100 - sliderPosition.value : sliderPosition.value
});

const clipPathStyle = computed(() => {
    const hiddenAmount = 100 - visualPosition.value
    return isVertical.value
        ? `inset(0 0 ${hiddenAmount}% 0)` // Coupe par le bas en vertical
        : `inset(0 ${hiddenAmount}% 0 0)` // Coupe par la droite en horizontal
});

const ariaValueText = computed(() => {
    const before = sliderPosition.value
    const after = 100 - before
    return `${before}% de l'image avant, ${after}% de l'image après`
});

const presets = computed(() => [
    { label: "Avant (100%)", value: isVertical.value ? 0 : 100 },
    { label: "Comparer (50/50)", value: 50 },
    { label: "Après (100%)", value: isVertical.value ? 100 : 0 }
]);
</script>

<template>
    <UContainer class="max-w-4xl my-6">
        <figure class="m-0 space-y-3">
            <div
                class="@container relative w-full aspect-16/10 overflow-hidden rounded-xl border border-(--bg-2) bg-(--bg) shadow-xl select-none group">
                <NuxtImg :src="imageAfter" :alt="altAfter" :class="grayscale ? 'grayscale-100' : ''"
                    class="block w-full h-full absolute inset-0 object-cover pointer-events-none" loading="lazy" />

                <div class="absolute inset-0 w-full h-full will-change-[clip-path] pointer-events-none"
                    :style="{ clipPath: clipPathStyle }">
                    <NuxtImg :src="imageBefore" :alt="altBefore" :class="grayscale ? 'grayscale-100' : ''"
                        class="block w-full h-full absolute inset-0 object-cover" loading="lazy" />
                </div>

                <div aria-hidden="true"
                    class="px-2.5 py-1 text-xs font-semibold uppercase tracking-wider rounded-md border border-(--border-subtle) bg-(--bg)/90 text-(--text-2) absolute z-10 pointer-events-none backdrop-blur-sm shadow-sm"
                    :class="isVertical ? 'top-4 left-4' : 'bottom-4 left-4'">
                    Avant
                </div>

                <div aria-hidden="true"
                    class="px-2.5 py-1 text-xs font-semibold uppercase tracking-wider rounded-md border border-(--border-subtle) bg-(--bg)/90 text-(--text-2) absolute z-10 pointer-events-none backdrop-blur-sm shadow-sm"
                    :class="isVertical ? 'bottom-4 left-4' : 'bottom-4 right-4'">
                    Après
                </div>

                <label :for="sliderId" class="sr-only">
                    {{ labelText }}
                </label>
                <input v-model="sliderPosition" type="range" :id="sliderId" min="0" max="100" step="1"
                    :aria-orientation="orientation" :aria-valuetext="ariaValueText"
                    class="peer absolute opacity-0 m-0 focus-visible:outline-none z-20"
                    :class="isVertical ? 'w-[100cqh] h-[100cqw] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 cursor-ns-resize' : 'inset-0 w-full h-full cursor-ew-resize'" />

                <!-- Visual bar separator -->
                <div aria-hidden="true"
                    class="absolute bg-(--accent) pointer-events-none z-10 peer-focus-visible:bg-(--brand,#d62628)"
                    :class="isVertical ? 'inset-x-0 h-0.5 -translate-y-1/2' : 'inset-y-0 w-0.5 -translate-x-1/2'"
                    :style="isVertical ? { top: `${visualPosition}%` } : { left: `${visualPosition}%` }">
                    <div class="handle-knob flex items-center justify-center absolute -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-(--bg) border-2 border-(--accent-soft) text-(--accent) shadow-lg transition-transform duration-200 group-hover:scale-105 group-hover:text-(--accent-hover)"
                        :style="isVertical ? { top: `${visualPosition}%`, left: '50%' } : { left: `${visualPosition}%`, top: '50%' }"
                        aria-hidden="true">
                        <UIcon :name="isVertical ? 'fa7-solid:arrows-up-down' : 'fa7-solid:arrows-left-right'"
                            class="w-5 h-5" />
                    </div>
                </div>
            </div>

            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between pt-1 gap-3">
                <figcaption v-if="caption" class="text-sm text-(--text-2)">
                    {{ caption }}
                </figcaption>

                <div v-if="showQuickControls" role="group" aria-label="Positions prédéfinies de comparaison"
                    class="flex items-center gap-1.5 self-start sm:self-auto">
                    <UButton v-for="preset in presets" :key="preset.value" size="xs"
                        :color="sliderPosition === preset.value ? 'primary' : 'neutral'"
                        :variant="sliderPosition === preset.value ? 'solid' : 'outline'"
                        :aria-pressed="sliderPosition === preset.value" @click="sliderPosition = preset.value">
                        {{ preset.label }}
                    </UButton>
                </div>
            </div>
        </figure>
    </UContainer>
</template>

<style lang="css" scoped>
input[type="range"]:focus-visible+div>div {
    outline: 3px solid var(--brand, #d62628);
    outline-offset: 3px;
    scale: 1.1;
}
</style>