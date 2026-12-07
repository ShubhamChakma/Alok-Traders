export default function ProductComparison({ items = [], onRemove }) {
  if (!items.length) {
    return <p>No products selected for comparison.</p>;
  }

  return (
    <div className="product-comparison">
      <table>
        <thead>
          <tr>
            <th>Feature</th>
            {items.map((item) => (
              <th key={item.id || item.slug}>
                {item.name}
                {onRemove && (
                  <button
                    type="button"
                    onClick={() => onRemove(item.id || item.slug)}
                    style={{ marginLeft: "8px" }}
                  >
                    ×
                  </button>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Brand</td>
            {items.map((item) => (
              <td key={item.id || item.slug}>{item.brand || "-"}</td>
            ))}
          </tr>
          <tr>
            <td>Category</td>
            {items.map((item) => (
              <td key={item.id || item.slug}>{item.category || "-"}</td>
            ))}
          </tr>
          <tr>
            <td>Wattage</td>
            {items.map((item) => (
              <td key={item.id || item.slug}>{item.wattage || "-"}</td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
