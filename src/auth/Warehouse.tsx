import { Button, Label, Spinner, Select, ListBox, NumberField } from "@heroui/react";
import AuthLayout from "../layout/AuthLayout";

export default function Warehouse() {
  return (
    <AuthLayout>
      <form action="" className="space-y-4">
        {/* language select */}
        <Select variant="secondary" placeholder="Select language">
          <Label>Language</Label>
          <Select.Trigger>
            <div className="flex gap-2 items-center">
              <span className="icon-[material-symbols-light--language]"></span>
              <Select.Value />
            </div>
            <Select.Indicator />
          </Select.Trigger>
          <Select.Popover>
            <ListBox>
              <ListBox.Item id="florida">
                English
                <ListBox.ItemIndicator />
              </ListBox.Item>
              <ListBox.Item id="delaware">
                French
                <ListBox.ItemIndicator />
              </ListBox.Item>
            </ListBox>
          </Select.Popover>
        </Select>
        {/* warehouse select */}
        <Select variant="secondary" placeholder="Select warehouse">
          <Label>Warehouse</Label>
          <Select.Trigger>
            <div className="flex gap-2 items-center">
              <span className="icon-[tabler--building]"></span>
              <Select.Value />
            </div>
            <Select.Indicator />
          </Select.Trigger>
          <Select.Popover>
            <ListBox>
              <ListBox.Item id="florida">
                Retail
                <ListBox.ItemIndicator />
              </ListBox.Item>
              <ListBox.Item id="delaware">
                Wholesale
                <ListBox.ItemIndicator />
              </ListBox.Item>
            </ListBox>
          </Select.Popover>
        </Select>
        <NumberField variant="secondary" isReadOnly>
          <Label>User limit</Label>
          <NumberField.Group>
            <span className="icon-[mdi--users-outline] ml-3"></span>
            <NumberField.Input value={60} />
          </NumberField.Group>
        </NumberField>
        <Button fullWidth className="mt-3">
          {({ isPending }) => (
            <>
              Proceed
              {isPending ? <Spinner color="current" size="sm" /> : null}
            </>
          )}
        </Button>
      </form>
    </AuthLayout>
  );
}
