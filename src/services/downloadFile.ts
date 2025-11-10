import axios from "axios";

export async function downloadFile({
  service,
  name,
}: {
  service: () => Promise<Blob>;
  name: string;
}) {
  const blob = await service();

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

export async function downloadAttachment({
  url,
  name,
}: {
  url: string;
  name: string;
}) {
  const { data } = await axios.get(url, { responseType: "blob" });
console.log("data.....",data);

  const blobUrl = URL.createObjectURL(data);
  const a = document.createElement("a");
  a.href = blobUrl;
  a.download = name;
  a.click();
  URL.revokeObjectURL(blobUrl);
}
