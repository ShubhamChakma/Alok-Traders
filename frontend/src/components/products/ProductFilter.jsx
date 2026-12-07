export default function ProductFilter({
  categories,
  category,
  subcategories,
  subcategory,
  brands,
  brand,
  wattages,
  wattage,
  onCategory,
  onSubcategory,
  onBrand,
  onWattage,
  onReset,
}) {
  return (
    <aside className="card filters">
      <div className="between">
        <h3>Filters</h3>

        <button
          className="plain red"
          onClick={onReset}
        >
          Reset
        </button>
      </div>

      <label>
        Category

        <select
          value={category}
          onChange={(e) => onCategory(e.target.value)}
        >
          <option value="all">
            All Categories
          </option>

          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </label>

      <label>
        Subcategory

        <select
          value={subcategory}
          onChange={(e) => onSubcategory(e.target.value)}
        >
          <option value="all">All Types</option>

          {subcategories.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>

      <label>
        Brand

        <select
          value={brand}
          onChange={(e) => onBrand(e.target.value)}
        >
          <option value="all">All Brands</option>

          {brands.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      </label>

      <label>
        Wattage

        <select
          value={wattage}
          onChange={(e) => onWattage(e.target.value)}
        >
          <option value="all">All Wattages</option>

          {wattages.map((w) => (
            <option key={w} value={w}>
              {w}W
            </option>
          ))}
        </select>
      </label>
    </aside>
  );
}