import EnquiryTable from "../../components/admin/EnquiryTable";

export default function ManageEnquiries() {
  return (
    <div className="admin-page">
      <h1>Manage Enquiries</h1>
      <EnquiryTable enquiries={[]} />
    </div>
  );
}
