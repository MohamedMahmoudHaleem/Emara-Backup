import {
  type CreateFormFormValues,
  type FormDetailsResponse,
  type FormInputPayload,
  type FormInputResponse,
  type InputFormValue,
  type InputTypeValue,
} from "../types/forms.type";

import { CAPABILITIES, capabilityEntries, getDefaultFileSettings } from "./capabilities";
import { createDefaultInput, getInputType } from "./input-types";
import { stripHtml } from "./form.utils";

export const getFormDefaultValues = (): CreateFormFormValues => ({
  title: "",
  description: "",
  is_published: true,
  inputs: [createDefaultInput()],
});

export const mapInputsToPayload = (
  inputs: InputFormValue[],
): FormInputPayload[] =>
  inputs.map((input) => {
    const payload: FormInputPayload = {
      label: input.label.trim(),
      type: input.type,
      is_required: Boolean(input.is_required),
    };

    if (typeof input.id === "number") {
      payload.id = input.id;
    }

    for (const [key, config] of capabilityEntries(
      getInputType(input.type)?.capabilities,
    )) {
      CAPABILITIES[key].toPayload(config, input, payload);
    }

    return payload;
  });

export const mapInputResponseToFormValue = (
  input: FormInputResponse,
): InputFormValue => {
  const inputType = (input.type?.value ?? "text") as InputTypeValue;

  const formValue: InputFormValue = {
    id: input.id,
    type: inputType,
    label: input.label ?? "",
    placeholder: "",
    is_required: Boolean(input.is_required),
    options: [],
    limits: { min: 1, max: 255 },
    file_settings: getDefaultFileSettings(),
    date_settings: { min: "", max: "", calendarType: "gregorian" },
    time_settings: { time: "" },
  };

  for (const [key, config] of capabilityEntries(
    getInputType(inputType)?.capabilities,
  )) {
    CAPABILITIES[key].fromResponse(config, input, formValue);
  }

  return formValue;
};

export const mapFormDetailsToFormValues = (
  form: FormDetailsResponse,
): CreateFormFormValues => {
  const inputs = form.inputs?.length
    ? form.inputs.map(mapInputResponseToFormValue)
    : [createDefaultInput()];

  return {
    title: form.title ?? "",
    description: stripHtml(form.description),
    inputs,
    is_published: Boolean(form.is_published),
  };
};