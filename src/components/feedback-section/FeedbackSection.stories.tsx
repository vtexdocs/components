import type { ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import FeedbackSection from './index'
import LibraryContextProvider from 'utils/context/libraryContext'
import { exampleContextProps } from 'utils/storybook-constants'
import { ThemeProvider } from '@vtex/brand-ui'

type FeedbackSectionStoryArgs = ComponentProps<typeof FeedbackSection> & {
  locale?: 'en' | 'pt' | 'es' | 'de' | 'ro'
}

const meta = {
  title: 'Example/FeedbackSection',
  component: FeedbackSection,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    locale: {
      control: 'select',
      options: ['en', 'pt', 'es', 'de', 'ro'],
      description: 'Language used for the feedback labels',
    },
  },
  args: {
    locale: 'en',
    urlToEdit:
      'https://github.com/vtexdocs/dev-portal-content/edit/main/docs/guides/example.md',
    pageUrl: 'https://developers.vtex.com/docs/guides/example',
    suggestEdits: true,
    shareButton: false,
    small: false,
  },
  decorators: [
    (Story, { args }) => (
      <ThemeProvider>
        <LibraryContextProvider
          {...exampleContextProps}
          locale={args.locale ?? 'en'}
        >
          <div style={{ width: 640 }}>
            <Story />
          </div>
        </LibraryContextProvider>
      </ThemeProvider>
    ),
  ],
  render: ({ locale, ...args }) => <FeedbackSection key={locale} {...args} />,
} satisfies Meta<FeedbackSectionStoryArgs>

export default meta
type Story = StoryObj<typeof meta>

export const SimpleFeedbackSection: Story = {}

/** Compact version used below the table of contents. */
export const Small: Story = {
  args: {
    small: true,
  },
}

export const WithShareButton: Story = {
  args: {
    shareButton: true,
  },
}

export const WithoutSuggestEdits: Story = {
  args: {
    suggestEdits: false,
  },
}

export const HelpCenter: Story = {
  args: {
    urlToEdit:
      'https://github.com/vtexdocs/help-center-content/edit/main/docs/tutorials/example.md',
    pageUrl: 'https://help.vtex.com/docs/tutorials/example',
  },
}

export const Spanish: Story = {
  args: {
    locale: 'es',
  },
}

export const Portuguese: Story = {
  args: {
    locale: 'pt',
  },
}

/** Follow-up panel opened automatically right after voting "Yes". */
export const FollowUpOpen: Story = {
  args: {
    defaultPanelStage: 'open',
  },
}

/** Follow-up panel after the user sends the optional comment/email. */
export const FollowUpSubmitted: Story = {
  args: {
    defaultPanelStage: 'submitted',
  },
}

/** Follow-up panel when sending the detailed feedback fails. */
export const FollowUpError: Story = {
  args: {
    defaultPanelStage: 'open',
    sendDetailedFeedback: async () => {
      throw new Error('Network error')
    },
  },
}

/** Compact version of the follow-up panel used next to the table of contents. */
export const FollowUpOpenSmall: Story = {
  args: {
    small: true,
    defaultPanelStage: 'open',
  },
}
