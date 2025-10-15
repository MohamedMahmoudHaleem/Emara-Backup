import BreadCrumbs from "../../Components/BreadCrumbs";

export default function News() {
  return (
    <div>
      <BreadCrumbs
        crumbs={[
          { name: "الرئيسية", path: "/" },
          { name: "يومية الإمارة و المحافظات" },
        ]}
      />
    </div>
  );
}
