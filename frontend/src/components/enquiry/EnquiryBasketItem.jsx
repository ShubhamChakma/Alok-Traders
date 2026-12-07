export default function EnquiryBasketItem({ item, onUpdateQty, onRemove }) {
  return (
    <div className="enquiry-basket-item">
      <div className="item-info">
        <h4>{item.name}</h4>
        {item.brand && <span className="item-brand">{item.brand}</span>}
      </div>
      <div className="item-actions">
        <input
          type="number"
          min="1"
          value={item.quantity || 1}
          onChange={(e) =>
            onUpdateQty && onUpdateQty(item.id, Number(e.target.value) || 1)
          }
        />
        <button
          type="button"
          onClick={() => onRemove && onRemove(item.id)}
          className="btn-remove"
        >
          Remove
        </button>
      </div>
    </div>
  );
}
