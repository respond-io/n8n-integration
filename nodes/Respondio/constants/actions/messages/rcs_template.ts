import { INodeProperties } from "n8n-workflow";

export default {
  generateFields: (): INodeProperties[] => [
    {
      displayName: 'RCS Template Name or ID',
      required: true,
      name: 'contentSid',
      type: 'options',
      description: 'Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>',
      default: '',
      typeOptions: {
        loadOptionsMethod: 'getRcsTemplates',
        loadOptionsDependsOn: ['channelId']
      },
      displayOptions: {
        show: {
          messageType: ['rcs_template'],
        }
      }
    },
    {
      displayName: 'RCS Template Variables',
      name: 'rcsTemplateVariables',
      type: 'resourceMapper',
      default: {
        mappingMode: 'defineBelow',
        value: null,
      },
      noDataExpression: true,
      required: true,
      typeOptions: {
        resourceMapper: {
          resourceMapperMethod: 'getRcsTemplateVariableFields',
          mode: 'add',
          addAllFields: true,
          multiKeyMatch: true,
          supportAutoMap: false,
        },
        loadOptionsDependsOn: ['contentSid']
      },
      displayOptions: {
        show: {
          messageType: ['rcs_template'],
          contentSid: [{ _cnd: { exists: true } }],
        }
      }
    },
  ]
}
