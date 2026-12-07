export default function Specifications({ product: p }) {
  const specifications = [
    ["Product Code", p.id],
    ["Product Type", p.subcategory],
    ["Brand", p.brand || "Contact supplier"],
    [
      "Wattage",
      p.wattage
        ? `${p.wattage}W`
        : "Contact supplier",
    ],
    ["Warranty", "Contact supplier"],
    ["Availability", "Contact supplier"],
  ];

  return (
    <table>
      <tbody>
        {specifications.map(([key, value]) => (
          <tr key={key}>
            <th>{key}</th>
            <td>{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}