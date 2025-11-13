import { type Control, type UseFormSetValue, type FieldArrayWithId } from 'react-hook-form'

export type QuestionTypeOption = {
  value: string
  label: string
}

export type QuestionItemProps = {
  control: Control<any>
  index: number
  questionTypes: QuestionTypeOption[]
  disableRemove: boolean
  onDuplicate: () => void
  onRemove: () => void
  setValue: UseFormSetValue<any>
  readOnly?: boolean
}

export type UseQuestionItemArgs = {
  control: Control<any>
  index: number
  setValue: UseFormSetValue<any>
  readOnly?: boolean
}

export type QuestionFileDefaults = {
  allowSpecificTypes: boolean
  allowedTypes: string[]
  maxFiles: number
  maxFileSize: number
}

export type QuestionScaleDefaults = {
  from: number
  to: number
}

export type UseQuestionItemResult = {
  questionType: string
  options: FieldArrayWithId<any, 'questions', 'id'>[]
  addOption: () => void
  removeOption: (optionIndex: number) => void
  shouldRenderOptions: boolean
  allowSpecificTypesValue: boolean
  fileDefaults: QuestionFileDefaults
  scaleDefaults: QuestionScaleDefaults
  currentScaleSettings?: { from?: number; to?: number }
  fileTypeOptions: Array<{ value: string; label: string }>
  maxFileCountOptions: number[]
  maxFileSizeOptions: Array<{ label: string; value: number }>
  scaleFromOptions: number[]
  scaleToOptions: number[]
}

export type QuestionItemHeaderProps = {
  control: Control<any>
  index: number
  questionTypes: QuestionTypeOption[]
  readOnly?: boolean
}

export type QuestionOptionsListProps = {
  control: Control<any>
  index: number
  questionType: string
  options: FieldArrayWithId<any, 'questions', 'id'>[]
  onAddOption: () => void
  onRemoveOption: (optionIndex: number) => void
  readOnly?: boolean
}

export type QuestionFileSettingsProps = {
  control: Control<any>
  index: number
  allowSpecificTypesValue: boolean
  fileDefaults: QuestionFileDefaults
  fileTypeOptions: Array<{ value: string; label: string }>
  maxFileCountOptions: number[]
  maxFileSizeOptions: Array<{ label: string; value: number }>
  readOnly?: boolean
}

export type QuestionScaleSettingsProps = {
  control: Control<any>
  index: number
  scaleDefaults: QuestionScaleDefaults
  scaleFromOptions: number[]
  scaleToOptions: number[]
  currentScaleSettings?: { from?: number; to?: number }
  readOnly?: boolean
}

export type QuestionItemFooterProps = {
  control: Control<any>
  index: number
  disableRemove: boolean
  onDuplicate: () => void
  onRemove: () => void
  readOnly?: boolean
}

