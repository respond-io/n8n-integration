import { INodeProperties } from "n8n-workflow";

export default {
  generateFields: (): INodeProperties[] => [
    {
      displayName: 'RCS Template Content SID',
      required: true,
      name: 'contentSid',
      type: 'string',
      description: 'The Content SID of the RCS template, for example HX0a1b2c3d4e5f60718293a4b5c6d7e8f9. Copy it from the template\'s API payload in respond.io.',
      default: '',
      displayOptions: {
        show: {
          messageType: ['rcs_template'],
        }
      }
    },
    {
      displayName: 'RCS Template Variables',
      name: 'rcsTemplateVariables',
      type: 'fixedCollection',
      placeholder: 'Add Variable',
      description: 'One entry per template variable',
      typeOptions: { multipleValues: true },
      default: {},
      displayOptions: {
        show: {
          messageType: ['rcs_template'],
        }
      },
      options: [
        {
          displayName: 'Variable',
          name: 'variables',
          values: [
            {
              displayName: 'Variable Number',
              name: 'number',
              type: 'number',
              description: 'The variable number, for example 1 for {{1}}',
              default: 1,
            },
            {
              displayName: 'Value',
              name: 'value',
              type: 'string',
              description: 'The value for this variable',
              default: '',
            },
          ],
        },
      ],
    },
  ]
}
