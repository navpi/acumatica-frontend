import { Button, InputGroup, Label, Spinner, TextField } from "@heroui/react";
import AuthLayout from "../layout/AuthLayout";

export default function Login() {
  return (
    <AuthLayout>
      <form action="" className="space-y-4">
        <TextField variant="secondary" value="orgab">
          <Label>Organization</Label>
          <InputGroup>
            <InputGroup.Prefix>
              <span className="icon-[octicon--organization-24]"></span>
            </InputGroup.Prefix>
            <InputGroup.Input />
          </InputGroup>
        </TextField>
        <TextField variant="secondary">
          <Label>Username</Label>
          <InputGroup>
            <InputGroup.Prefix>
              <span className="icon-[mdi--user-outline]"></span>
            </InputGroup.Prefix>
            <InputGroup.Input />
          </InputGroup>
        </TextField>
        <TextField variant="secondary">
          <Label>Password</Label>
          <InputGroup>
            <InputGroup.Prefix>
              <span className="icon-[mdi--password-outline]"></span>
            </InputGroup.Prefix>
            <InputGroup.Input type="password" />
          </InputGroup>
        </TextField>
        <Button fullWidth className="mt-3">
          {({ isPending }) => (
            <>
              Login
              {isPending ? <Spinner color="current" size="sm" /> : null}
            </>
          )}
        </Button>
      </form>
    </AuthLayout>
  );
}
