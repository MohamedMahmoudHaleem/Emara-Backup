import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import { useEffect, useMemo, useRef } from "react";
import { useFieldArray, useWatch } from "react-hook-form";

import {
  type QuestionFileDefaults,
  type QuestionScaleDefaults,
  type UseQuestionItemArgs,
  type UseQuestionItemResult,
} from "./question-item.types";

export function useQuestionItem({
  control,
  index,
  setValue,
  readOnly = false,
}: UseQuestionItemArgs): UseQuestionItemResult {
  const { enums } = useEnums();

  const fileDefaults = useMemo<QuestionFileDefaults>(
    () => ({
      allowSpecificTypes: false,
      allowedTypes: [],
      maxFiles: 1,
      maxFileSize: 1048576,
    }),
    []
  );

  const scaleDefaults = useMemo<QuestionScaleDefaults>(
    () => ({
      from: 1,
      to: 5,
    }),
    []
  );

  const fileTypeOptions =
    enums?.questionnaires?.questions?.option_file_type ?? [];

  const maxFileCountOptions = useMemo(() => [1, 2, 3, 5, 10], []);

  const maxFileSizeOptions = useMemo(
    () => [
      { label: "1", value: 1048576 },
      { label: "2", value: 2097152 },
      { label: "3", value: 3145728 },
      { label: "5", value: 5242880 },
      { label: "10", value: 10485760 },
    ],
    []
  );

  const {
    fields: options,
    append,
    remove,
    replace,
  } = useFieldArray({
    control,
    name: `questions.${index}.options`,
  });

  const questionType = useWatch({
    control,
    name: `questions.${index}.type`,
  }) as string;

  const allowSpecificTypesValue = Boolean(
    useWatch({
      control,
      name: `questions.${index}.file_settings.allowSpecificTypes`,
    })
  );

  const currentFileSettings = useWatch({
    control,
    name: `questions.${index}.file_settings`,
  }) as {
    allowSpecificTypes?: boolean;
    allowedTypes?: string[];
    maxFiles?: number;
    maxFileSize?: number;
  };

  const scaleSettings = useWatch({
    control,
    name: `questions.${index}.scale_settings`,
  }) as { from?: number; to?: number } | undefined;

  const shouldRenderOptions = useMemo(
    () =>
      ["multiple_choice", "dropdown_list", "checkboxes"].includes(questionType),
    [questionType]
  );

  const previousTypeRef = useRef(questionType);

  const scaleFromOptions = useMemo(
    () => Array.from({ length: 10 }, (_, i) => i),
    []
  );
  const scaleToOptions = useMemo(
    () => Array.from({ length: 10 }, (_, i) => i + 1),
    []
  );

  useEffect(() => {
    if (readOnly) {
      return;
    }

    if (previousTypeRef.current === questionType) {
      return;
    }

    previousTypeRef.current = questionType;

    if (shouldRenderOptions) {
      replace([{ value: "" }, { value: "" }]);
    } else {
      replace([]);
    }

    if (questionType === "file_upload") {
      const allowSpecificTypes =
        currentFileSettings?.allowSpecificTypes ??
        fileDefaults.allowSpecificTypes;

      const nextFileSettings = {
        allowSpecificTypes: Boolean(allowSpecificTypes),
        allowedTypes:
          allowSpecificTypes && currentFileSettings?.allowedTypes?.length
            ? [...currentFileSettings.allowedTypes]
            : [...fileDefaults.allowedTypes],
        maxFiles: currentFileSettings?.maxFiles ?? fileDefaults.maxFiles ?? 1,
        maxFileSize:
          currentFileSettings?.maxFileSize ?? fileDefaults.maxFileSize ?? 1,
      };

      setValue(`questions.${index}.file_settings`, nextFileSettings, {
        shouldDirty: false,
        shouldValidate: true,
      });
    } else {
      setValue(
        `questions.${index}.file_settings`,
        { ...fileDefaults },
        { shouldDirty: false, shouldValidate: false }
      );
    }

    if (questionType === "linear_scale") {
      setValue(
        `questions.${index}.scale_settings`,
        { ...scaleDefaults },
        { shouldDirty: false, shouldValidate: true }
      );
    } else {
      setValue(
        `questions.${index}.scale_settings`,
        { ...scaleDefaults },
        { shouldDirty: false, shouldValidate: false }
      );
    }
  }, [
    readOnly,
    fileDefaults,
    scaleDefaults,
    currentFileSettings,
    questionType,
    setValue,
    index,
    replace,
    shouldRenderOptions,
  ]);

  useEffect(() => {
    if (readOnly) {
      return;
    }

    if (!shouldRenderOptions) {
      return;
    }

    if (options.length >= 2) {
      return;
    }

    const missingOptions = 2 - options.length;
    Array.from({ length: missingOptions }).forEach(() => {
      append({ value: "" }, { shouldFocus: false });
    });
  }, [append, options, shouldRenderOptions, readOnly]);

  useEffect(() => {
    if (readOnly) {
      return;
    }

    if (questionType !== "file_upload") {
      return;
    }

    if (allowSpecificTypesValue) {
      return;
    }

    setValue(`questions.${index}.file_settings.allowedTypes`, [], {
      shouldDirty: false,
      shouldValidate: true,
    });
  }, [allowSpecificTypesValue, index, questionType, readOnly, setValue]);

  useEffect(() => {
    if (readOnly) {
      return;
    }

    if (questionType !== "linear_scale") {
      return;
    }

    const fromValue = scaleSettings?.from ?? scaleDefaults.from;
    const toValue = scaleSettings?.to ?? scaleDefaults.to;

    if (toValue <= fromValue) {
      const nextTo = Math.min(10, fromValue + 1);
      setValue(`questions.${index}.scale_settings.to`, nextTo, {
        shouldDirty: false,
        shouldValidate: true,
      });
    }
  }, [
    readOnly,
    index,
    questionType,
    scaleDefaults.from,
    scaleDefaults.to,
    scaleSettings,
    setValue,
  ]);

  const addOption = () => {
    if (readOnly) {
      return;
    }

    append({ value: "" }, { shouldFocus: false });
  };

  const removeOption = (optionIndex: number) => {
    if (readOnly) {
      return;
    }

    remove(optionIndex);
  };

  return {
    questionType,
    options,
    addOption,
    removeOption,
    shouldRenderOptions,
    allowSpecificTypesValue,
    fileDefaults,
    scaleDefaults,
    fileTypeOptions,
    maxFileCountOptions,
    maxFileSizeOptions,
    scaleFromOptions,
    scaleToOptions,
    currentScaleSettings: scaleSettings,
  };
}
