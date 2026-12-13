<template>
    <div :class="['resizeTester', { resizeTesterClip: clip, resizeTesterHasOverflow: overflowCount > 0 }]">
        <div class="resizeTesterBar">
            <span class="resizeTesterSize">{{ size }}</span>
            <span v-if="overflowCount" class="resizeTesterBadge">overflow: {{ overflowCount }}</span>
            <button type="button" class="resizeTesterToggle" @click="clip = !clip">
                {{ clip ? 'przycięte' : 'widoczne' }}
            </button>
            <button type="button" class="resizeTesterToggle" @click="reset">reset</button>
        </div>
        <div ref="box" class="resizeTesterBox" :style="boxStyle">
            <slot/>
            <div
                class="resizeTesterGrip"
                title="Przeciągnij, żeby zmienić rozmiar"
                @pointerdown="startDrag"
            ></div>
        </div>
    </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

// Playground only: a box you can drag smaller/bigger to see how components behave with little space.
// Every element that spills out of itself gets a red dashed outline (data-overflow).
export default defineComponent({
    name: 'ResizeTester',
    props: {
        width: { type: String, default: '100%' },
        height: { type: String, default: 'auto' },
    },
    data() {
        return {
            dragWidth: undefined as number | undefined,
            dragHeight: undefined as number | undefined,
            size: '',
            overflowCount: 0,
            clip: false,
            observer: undefined as ResizeObserver | undefined,
        }
    },
    computed: {
        boxStyle(): Record<string, string> {
            return {
                width: this.dragWidth !== undefined ? `${this.dragWidth}px` : this.width,
                height: this.dragHeight !== undefined ? `${this.dragHeight}px` : this.height,
            }
        },
    },
    watch: {
        clip() {
            this.$nextTick(this.check)
        },
    },
    mounted() {
        const box = this.$refs.box as HTMLElement
        this.observer = new ResizeObserver(() => this.check())
        this.observer.observe(box)
        Array.from(box.children).forEach(child => this.observer!.observe(child))
    },
    updated() {
        this.check()
    },
    beforeUnmount() {
        this.observer?.disconnect()
    },
    methods: {
        check() {
            const box = this.$refs.box as HTMLElement | undefined
            if (!box) return
            this.size = `${Math.round(box.clientWidth)} × ${Math.round(box.clientHeight)}`

            const boxRect = box.getBoundingClientRect()
            let count = 0
            box.querySelectorAll<HTMLElement>('*').forEach(element => {
                if (element.classList.contains('resizeTesterGrip')) return
                const style = getComputedStyle(element)
                const rect = element.getBoundingClientRect()
                // sticks out of the tester box
                const outside = rect.width > 0 && (
                    rect.left < boxRect.left - 1 || rect.right > boxRect.right + 1
                    || rect.top < boxRect.top - 1 || rect.bottom > boxRect.bottom + 1
                )
                // inline elements have no box of their own; scroll containers handle their overflow
                const measurable = element.clientWidth > 0 && style.display !== 'inline'
                const visible = style.overflowX === 'visible' || style.overflowY === 'visible'
                const spills = element.scrollWidth > element.clientWidth + 1 || element.scrollHeight > element.clientHeight + 1
                const overflowing = (measurable && visible && spills) || outside
                element.toggleAttribute('data-overflow', overflowing)
                if (overflowing) count++
            })
            // content sticking out of the tester box itself
            if (box.scrollWidth > box.clientWidth + 1 || box.scrollHeight > box.clientHeight + 1) count++
            this.overflowCount = count
        },
        startDrag(event: PointerEvent) {
            if (event.button !== 0) return
            event.preventDefault()
            const grip = event.currentTarget as HTMLElement
            const box = this.$refs.box as HTMLElement
            grip.setPointerCapture(event.pointerId)

            const startWidth = box.offsetWidth
            const startHeight = box.offsetHeight
            const { clientX, clientY } = event

            const move = (moveEvent: PointerEvent) => {
                this.dragWidth = Math.max(16, startWidth + moveEvent.clientX - clientX)
                // the height stays automatic until it is dragged on purpose
                const deltaY = moveEvent.clientY - clientY
                if (this.dragHeight !== undefined || Math.abs(deltaY) > 8) {
                    this.dragHeight = Math.max(16, startHeight + deltaY)
                }
            }
            const end = () => {
                grip.removeEventListener('pointermove', move)
                grip.removeEventListener('pointerup', end)
                grip.removeEventListener('pointercancel', end)
            }
            grip.addEventListener('pointermove', move)
            grip.addEventListener('pointerup', end)
            grip.addEventListener('pointercancel', end)
        },
        reset() {
            this.dragWidth = undefined
            this.dragHeight = undefined
        },
    },
})
</script>

<style scoped>
.resizeTester {
  display: flex;
  flex-direction: column;
  gap: var(--unit-xs);
  min-width: 0;
  padding: var(--unit-s);
}

.resizeTesterBar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--unit-xs);
  font-size: 0.6875rem;
  color: var(--bu-text-muted);
  user-select: none;
  -webkit-user-select: none;
}
.resizeTesterSize {
  font-variant-numeric: tabular-nums;
  margin-right: auto;
}
.resizeTesterBadge {
  padding: 0 0.375rem;
  border-radius: var(--bu-radius-pill);
  background: var(--bu-danger-soft);
  color: var(--bu-danger);
  font-weight: 700;
}
.resizeTesterToggle {
  padding: 0 0.375rem;
  border: 1px solid var(--bu-border);
  border-radius: var(--bu-radius-pill);
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

.resizeTesterBox {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  place-items: center;
  gap: var(--unit-s);
  max-width: 100%;
  min-width: 16px;
  min-height: 16px;
  padding: var(--unit-s);
  border: 1px dashed var(--bu-border-strong);
  border-radius: var(--bu-radius-s);
}
.resizeTester.resizeTesterClip .resizeTesterBox {
  overflow: hidden;
}
.resizeTester.resizeTesterHasOverflow .resizeTesterBox {
  border-color: var(--bu-danger);
}

.resizeTesterBox :deep([data-overflow]) {
  outline: 1px dashed var(--bu-danger);
  outline-offset: -1px;
}

.resizeTesterGrip {
  position: absolute;
  right: -1px;
  bottom: -1px;
  width: 0.875rem;
  height: 0.875rem;
  border-right: 2px solid var(--bu-text-muted);
  border-bottom: 2px solid var(--bu-text-muted);
  border-bottom-right-radius: var(--bu-radius-s);
  cursor: nwse-resize;
  touch-action: none;
}
.resizeTesterGrip:hover {
  border-color: var(--bu-accent);
}
</style>
