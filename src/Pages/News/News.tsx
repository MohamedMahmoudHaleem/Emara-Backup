import BreadCrumbs from "../../Components/BreadCrumbs";
import CustomTable from "../../Components/CustomTable/CustomTable";

export default function News() {
  return (
    <div>
      <BreadCrumbs
        crumbs={[
          { name: "الرئيسية", path: "/" },
          { name: "يومية الإمارة و المحافظات" },
        ]}
      />

      <CustomTable
        title="يومية الإمارة و المحافظات"
        columns={[
          { key: "name", label: "اسم الخبر" },
          { key: "desc", label: "محتوى الخبر" },
          { key: "date", label: "تاريخ النشر" },
          { key: "actions", label: "الإجراءات" },
        ]}
        rows={Array.from({ length: 10 }).map(() => ({
          name: "نائب أمير المنطقة الشرقية يتلقي مدير شرطة المنطقة الشرقية",
          desc: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة، لقد تم توليد هذا النص من مولد النص العربى",
          date: "03 أكتوبر، 2025",
        }))}
        hasPagination={true}
        totalPagesCount={2}
        page={1}
        hasSearch
        filters={"sdaf"}
      />
    </div>
  );
}
