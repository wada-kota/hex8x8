import type { Meta, StoryObj } from '@storybook/react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './tabs';

const meta: Meta<typeof Tabs> = {
  title: 'shared/tabs/Tabs',
  component: Tabs,
  args: {},
};
export default meta;
type Story = StoryObj<typeof Tabs>;

export const Default: Story = {
  render: () => (
    <Tabs className="w-[400px] rounded-lg border p-4" defaultValue="りんご">
      <TabsList className="w-full border-b">
        <TabsTrigger variant="underline" value="りんご">
          りんご
        </TabsTrigger>
        <TabsTrigger variant="underline" value="ばなな">
          ばなな
        </TabsTrigger>
      </TabsList>

      <TabsContent value="りんご" className="mt-4 space-y-3">
        <h3>美味しいりんごの特徴</h3>
        <p>・全体的に赤く、色つやがいい</p>
        <p>・おしり部分が深くくぼんでいて、変形していない</p>
      </TabsContent>

      <TabsContent value="ばなな" className="mt-4 space-y-3">
        <h3>美味しいばななの特徴</h3>
        <p>・付け根から先まで太い</p>
        <p>・房の中央部分である</p>
      </TabsContent>
    </Tabs>
  ),
};
