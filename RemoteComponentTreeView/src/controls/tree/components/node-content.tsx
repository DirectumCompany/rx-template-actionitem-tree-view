import React, { useMemo } from 'react';
import { Card, Tag, Typography } from 'antd';
import { useTranslation } from 'react-i18next';

import { STATUS_CONFIG } from '../../../utils/constants';
import type { ITask } from '../../tree/types';
import { resolveStatusKey } from '../status';

import './node-content.css';

const { Text } = Typography;

interface INodeContentProps {
  nodeDatum: ITask;
  entityId: number;
  toggleNode: () => void;
}

export const NodeContent: React.FC<INodeContentProps> = ({ nodeDatum, entityId }) => {
  const { t } = useTranslation();
  const { attributes, name } = nodeDatum;

  const statusKey = useMemo(
    () => resolveStatusKey(attributes.Status, attributes.Id === entityId),
    [attributes.Status, attributes.Id, entityId]
  );

  const { icon } = STATUS_CONFIG[statusKey];

  return (
    <div className='node-content'>
      <Card
        title={name}
        hoverable={false}
        className='node-content__card'
        data-status={statusKey}
        classNames={{
          header: 'node-content__header',
          body: 'node-content__body',
          title: 'node-content__title'
        }}
        onClick={() =>
          attributes.Hyperlink && window.open(attributes.Hyperlink, '_blank', 'noopener,noreferrer')
        }
      >
        <div className='node-content__info'>
          {/* Исполнитель */}
          <div className='node-content__row'>
            <Text type='secondary' className='node-content__label'>
              {t('tree.assignee')}
            </Text>
            <Text strong={true} className='node-content__value'>
              {attributes.Assignee}
            </Text>
          </div>

          {/* Срок */}
          <div className='node-content__row'>
            <Text type='secondary' className='node-content__label'>
              {t('tree.deadline')}
            </Text>
            <Tag color='blue' className='node-content__deadline'>
              {attributes.Deadline}
            </Tag>
          </div>
        </div>
      </Card>

      {/* Иконка статуса в правом нижнем углу */}
      {icon ? <img src={icon} alt={statusKey} className='node-content__status-icon' /> : null}
    </div>
  );
};
