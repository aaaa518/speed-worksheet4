/**
 * 基于排序键和是否反向，对表格数据进行排序
 * @param tableData 待排序的数据（对象数组）
 * @param sortKey 排序字段（对象的键）
 * @param reverse 是否反向排序（false=升序，true=降序）
 * @returns 排序后的数组
 */
export function sortData<T>(
  tableData: T[],
  sortKey: keyof T,
  reverse: boolean
): T[] {
  const sortedData = tableData.sort((a, b) => {
    return a[sortKey] > b[sortKey] ? 1 : -1;
  });

  if (reverse) {
    return sortedData.reverse();
  }

  return sortedData;
}