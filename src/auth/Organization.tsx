import { InputGroup, Label, TextField } from "@heroui/react";
import AuthLayout from "../layout/AuthLayout";

export default function Organization() {
  return (
    <AuthLayout>
      <TextField variant="secondary" className="mt-4">
        <Label>Organization</Label>
        <InputGroup>
          <InputGroup.Prefix>
            <span className="icon-[octicon--organization-24]"></span>
          </InputGroup.Prefix>
          <InputGroup.Input placeholder="Enter organization id" />
        </InputGroup>
      </TextField>
    </AuthLayout>
  );
}
