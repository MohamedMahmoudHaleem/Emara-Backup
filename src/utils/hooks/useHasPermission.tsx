import { useAbilities } from "@/Contexts/AbilitiesContext";

export default function useHasPermission() {
  const { abilities } = useAbilities();
  return (path: string): boolean => {
    return (
      path.split(".").reduce((obj, key) => obj?.[key], abilities as any) ===
      true
    );
  };
}
