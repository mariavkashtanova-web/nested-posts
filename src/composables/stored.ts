import { ref, shallowRef, watch, type Ref, type ShallowRef } from 'vue';

const cacheStored = new Map<string, ShallowRef<string>>();
export function useStored(key: string, defaultValue: string = '') {
  const stored =
    cacheStored.get(key) ??
    shallowRef(localStorage.getItem(key) ?? defaultValue);

  cacheStored.set(key, stored);
  watch(stored, newStored => localStorage.setItem(key, newStored));
  return stored;
}

export function useStoredSet<T>(key: string) {
  const storedStr = useStored(key, '[]');
  const storedSet = ref(new Set(JSON.parse(storedStr.value) as T[]));
  watch(
    storedSet,
    newStoredSet => (storedStr.value = JSON.stringify([...newStoredSet])),
    { deep: true },
  );
  return storedSet;
}

export function useStoredMap<T extends Map<unknown, unknown>>(
  key: string,
): Ref<T> {
  const storedStr = useStored(key, '[]'); // какое значение по умолчанию вторым аргументом? Можно использовать пустой массив? Из него эта функция же все равно сделает нормальный пустой Map?

  const storedMap = ref(new Map(JSON.parse(storedStr.value)) as T);
  watch(
    storedMap,
    newStoredMap =>
      (storedStr.value = JSON.stringify(Array.from(newStoredMap))),
    { deep: true },
  );
  return storedMap as Ref<T>;
}

// export function useStoredArray(key: string) {
//   const storedStr = useStored(key, '[]');
//   const storedArr = computed({
//     get: () => reactive(JSON.parse(storedStr.value)),
//     set: value => (storedStr.value = JSON.stringify(value)),
//   });
//   return storedArr;
// }
