import React, { useState } from 'react';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import KeyboardDoubleArrowRightIcon from '@mui/icons-material/KeyboardDoubleArrowRight';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardDoubleArrowLeftIcon from '@mui/icons-material/KeyboardDoubleArrowLeft';
import Button from "@mui/material/Button";
// Додаємо компоненти MUI для розмітки та списків
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Checkbox from '@mui/material/Checkbox';
import ListItemButton from '@mui/material/ListItemButton';

function not(a: readonly number[], b: readonly number[]) {
    return a.filter((value) => b.indexOf(value) === -1);
}

function intersection(a: readonly number[], b: readonly number[]) {
    return a.filter((value) => b.indexOf(value) !== -1);
}

export default function Exercise2() {

    const [left, setLeft] = useState<readonly number[]>([0, 1, 2, 3]);
    const [right, setRight] = useState<readonly number[]>([4, 5, 6, 7]);

    const [checked, setChecked] = useState<readonly number[]>([]);

    const leftChecked = intersection(checked, left);
    const rightChecked = intersection(checked, right);

    const handleToggle = (value: number) => () => {
        const currentIndex = checked.indexOf(value);
        const newChecked = [...checked];

        if (currentIndex === -1) {
            newChecked.push(value);
        } else {
            newChecked.splice(currentIndex, 1);
        }

        setChecked(newChecked);
    };

    const handleMoveRight = () => {
        setRight(right.concat(leftChecked));
        setLeft(not(left, leftChecked));
        setChecked(not(checked, leftChecked));
    };

    const handleMoveAllRight = () => {
        setRight(right.concat(left));
        setLeft([]);
        setChecked([]);
    };

    const handleMoveLeft = () => {
        setLeft(left.concat(rightChecked));
        setRight(not(right, rightChecked));
        setChecked(not(checked, rightChecked));
    };

    const handleMoveAllLeft = () => {
        setLeft(left.concat(right));
        setRight([]);
        setChecked([]);
    };

    const customList = (items: readonly number[]) => (
        <Paper sx={{ width: 200, height: 230, overflow: 'auto' }}>
            <List dense component="div" role="list">
                {items.map((value: number) => {
                    const labelId = `transfer-list-item-${value}-label`;

                    return (
                        <ListItem
                            key={value}
                            role="listitem"
                            disablePadding
                        >
                            <ListItemButton onClick={handleToggle(value)}>
                                <ListItemIcon>
                                    <Checkbox
                                        checked={checked.indexOf(value) !== -1}
                                        tabIndex={-1}
                                        disableRipple
                                        inputProps={{
                                            'aria-labelledby': labelId,
                                        }}
                                    />
                                </ListItemIcon>
                                <ListItemText id={labelId} primary={`Item ${value}`} />
                            </ListItemButton>
                        </ListItem>
                    );
                })}
            </List>
        </Paper>
    );

    return (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: 2 }}>
            <Stack direction="row" spacing={2} alignItems="center">

                {customList(left)}

                <Stack direction="column" spacing={0.5}>
                    <Button
                        variant="outlined"
                        size="small"
                        onClick={handleMoveAllRight}
                        disabled={left.length === 0}
                        aria-label="move all right"
                    >
                        <KeyboardDoubleArrowRightIcon />
                    </Button>
                    <Button
                        variant="outlined"
                        size="small"
                        onClick={handleMoveRight}
                        disabled={leftChecked.length === 0}
                        aria-label="move selected right"
                    >
                        <KeyboardArrowRightIcon />
                    </Button>
                    <Button
                        variant="outlined"
                        size="small"
                        onClick={handleMoveLeft}
                        disabled={rightChecked.length === 0}
                        aria-label="move selected left"
                    >
                        <KeyboardArrowLeftIcon />
                    </Button>
                    <Button
                        variant="outlined"
                        size="small"
                        onClick={handleMoveAllLeft}
                        disabled={right.length === 0}
                        aria-label="move all left"
                    >
                        <KeyboardDoubleArrowLeftIcon />
                    </Button>
                </Stack>

                {customList(right)}
            </Stack>
        </Box>
    );
}
