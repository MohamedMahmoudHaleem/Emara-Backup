import { getFolderParticipantsService } from "@/services/folders";
import { QueryClient } from "@tanstack/react-query";
import * as yup from "yup";
import { IFolderParticipant } from "../folder.type";

export type TParticipant = { user_id: number; permission: string };

export const departmentParticipantsQuery = (departmentId?: number) => ({
  queryKey: ["get-folder-participants", departmentId],
  queryFn: (): Promise<IFolderParticipant[]> =>
    // only enabled / fetched with a department
    getFolderParticipantsService({ departmentId: departmentId as number }),
});

// the department permission and the custom participants rows
export const participantsSchema = (permissions: { value: string }[]) => ({
  // required once a department is picked, unless the form hides the participants (context)
  department_permission: yup
    .string()
    .when(
      ["department_id", "$withParticipants"],
      ([departmentId, withParticipants], schema) =>
        departmentId && withParticipants !== false
          ? schema.required("يجب اختيار صلاحية الإدارة")
          : schema.optional(),
    ),
  participants: yup
    .array(
      yup.object({
        user_id: yup
          .number()
          .typeError("يجب اختيار المشارك")
          .required("يجب اختيار المشارك"),
        permission: yup
          .string()
          .oneOf(
            permissions.map(({ value }) => value),
            "يجب اختيار الصلاحية",
          )
          .required("يجب اختيار الصلاحية"),
      }),
    )
    .default([]),
});

/**
 * the department members get the department permission,
 * then the custom rows add new participants or override a member's permission
 */
export const mergeParticipants = async (
  queryClient: QueryClient,
  {
    department_id,
    department_permission,
    participants,
  }: {
    department_id?: number;
    department_permission?: string;
    participants?: TParticipant[];
  },
): Promise<TParticipant[]> => {
  const permissionsByUser = new Map<number, string>();

  if (department_id && department_permission) {
    const users = await queryClient.fetchQuery(
      departmentParticipantsQuery(department_id),
    );
    users
      .filter((user) => user.selected)
      .forEach((user) => permissionsByUser.set(user.id, department_permission));
  }

  participants?.forEach(({ user_id, permission }) =>
    permissionsByUser.set(user_id, permission),
  );

  return [...permissionsByUser].map(([user_id, permission]) => ({
    user_id,
    permission,
  }));
};
