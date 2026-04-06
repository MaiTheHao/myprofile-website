'use client';

import React from 'react';
import styles from '@/styles/maintenance.module.scss';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faRocket } from '@fortawesome/free-solid-svg-icons';

const Maintenance: React.FC = () => {
  return (
    <div className={styles.maintenance_container}>
      <div className={styles.icon_area}>
        <FontAwesomeIcon icon={faRocket} />
      </div>
      <div className={styles.detail}>
        <h1 className={styles.title}>Hot Refactor</h1>
        <p className={styles.description}>
          The Neo Profile is currently undergoing a major structural upgrade.
          We are refining our digital presence to provide you with a smoother, 
          more premium experience.
        </p>
        <div className={styles.status_line}></div>
      </div>
    </div>
  );
};

export default Maintenance;
