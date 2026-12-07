import {
  ENQUIRY_STATUSES,
} from "../../utils/constants";

import {
  formatDate,
} from "../../utils/formatters";

export default function EnquiryTable({
  enquiries,
  onUpdate,
  onDelete,
}) {
  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th>Customer</th>
            <th>Requirements</th>
            <th>Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {enquiries.map((item) => (
            <tr key={item._id}>
              <td>
                <strong>{item.name}</strong>

                <br />

                <a href={`tel:${item.phone}`}>
                  {item.phone}
                </a>

                <br />

                {item.email}

                <br />

                {item.companyName}
              </td>

              <td